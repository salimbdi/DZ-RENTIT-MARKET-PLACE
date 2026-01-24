const { Item, Reservation, AvailabilityCalendar, User, Notification } = require('../models');
const { Op, Sequelize } = require('sequelize');

/**
 * Calculate total price with discounts based on rental duration
 */
const calculateTotalPrice = (dailyPrice, startDate, endDate, depositAmount) => {
  const start = new Date(startDate);
  const end = new Date(endDate);

  // Calculate the difference in time and convert to days
  const timeDifference = end.getTime() - start.getTime();
  const days = Math.round(timeDifference / (1000 * 3600 * 24)) + 1; // +1 to include both start and end dates

  let totalPrice = parseFloat(dailyPrice) * days;
  let discountApplied = 0;

  // Apply discount based on duration
  if (days >= 30) {
    // 20% discount for 30+ days
    discountApplied = totalPrice * 0.2;
    totalPrice = totalPrice - discountApplied;
  } else if (days >= 7) {
    // 10% discount for 7-29 days
    discountApplied = totalPrice * 0.1;
    totalPrice = totalPrice - discountApplied;
  }

  return {
    totalPrice,
    discountApplied,
    days,
    dailyPrice: parseFloat(dailyPrice)
  };
};

/**
 * Create a new reservation request with transaction protection to prevent race conditions
 */
exports.createReservation = async (req, res) => {
  const transaction = await Sequelize.transaction();

  try {
    const { itemId, startDate, endDate, notes } = req.body;

    // Verify user is authenticated
    const userId = req.userId;
    if (!userId) {
      await transaction.rollback();
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    // Validate required fields
    if (!itemId || !startDate || !endDate) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'Item ID, start date, and end date are required'
      });
    }

    // Check if item exists and is available
    const item = await Item.findByPk(itemId, { transaction });
    if (!item) {
      await transaction.rollback();
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    // Ensure the user is not trying to rent their own item
    if (item.ownerId === userId) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'You cannot rent your own item'
      });
    }

    // Validate dates
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'Invalid date format'
      });
    }

    if (end <= start) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'End date must be after start date'
      });
    }

    // Check availability for each day in the range - THIS IS THE CRITICAL SECTION
    // Using SELECT FOR UPDATE to lock the rows and prevent race conditions
    const unavailableDates = await AvailabilityCalendar.findAll({
      where: {
        itemId,
        date: {
          [Op.between]: [start, end]
        },
        status: {
          [Op.in]: ['reserved', 'blocked_by_owner'] // Updated to match the schema
        }
      },
      transaction,
      lock: transaction.LOCK.UPDATE // This prevents concurrent updates
    });

    if (unavailableDates.length > 0) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'Some dates are not available for reservation',
        unavailableDates: unavailableDates.map(date => date.date)
      });
    }

    // Check for any pending approvals that might conflict - also locked
    const pendingApprovals = await AvailabilityCalendar.findAll({
      where: {
        itemId,
        date: {
          [Op.between]: [start, end]
        },
        status: 'pending_approval'
      },
      transaction,
      lock: transaction.LOCK.UPDATE // Lock these rows too
    });

    if (pendingApprovals.length > 0) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'Some dates have pending reservations and cannot be booked yet',
        pendingDates: pendingApprovals.map(date => date.date)
      });
    }

    // Calculate total price with discounts
    const priceInfo = calculateTotalPrice(item.dailyPrice, startDate, endDate, item.depositAmount);

    // Create the reservation
    const reservation = await Reservation.create({
      itemId,
      renterId: userId,
      ownerId: item.ownerId,
      startDate: start,
      endDate: end,
      status: 'pending',
      totalPrice: priceInfo.totalPrice,
      discountPercentage: priceInfo.discountApplied ? (priceInfo.discountApplied / (priceInfo.dailyPrice * priceInfo.days)) * 100 : 0, // Store as percentage
      basePrice: priceInfo.dailyPrice * priceInfo.days, // Store original price before discount
      depositAmount: item.depositAmount,
      notes: notes || null
    }, { transaction });

    // Create availability calendar entries for pending approval
    const calendarPromises = [];
    const currentDate = new Date(start);
    while (currentDate <= end) {
      calendarPromises.push(
        AvailabilityCalendar.create({
          itemId,
          date: new Date(currentDate),
          status: 'pending_approval',
          reservationId: reservation.id
        }, { transaction })
      );
      currentDate.setDate(currentDate.getDate() + 1);
    }
    await Promise.all(calendarPromises);

    await transaction.commit();

    // Get the reservation with populated data (outside transaction)
    const reservationWithDetails = await Reservation.findByPk(reservation.id, {
      include: [
        {
          model: Item,
          as: 'item',
          include: [{
            model: User,
            as: 'owner',
            attributes: ['id', 'firstName', 'lastName', 'email']
          }]
        },
        {
          model: User,
          as: 'renter',
          attributes: ['id', 'firstName', 'lastName', 'email']
        }
      ]
    });

    // Create notification for the owner (outside transaction)
    await Notification.create({
      userId: item.ownerId,
      type: 'reservation_request',
      title: 'New Reservation Request',
      message: `${reservationWithDetails.renter.firstName} ${reservationWithDetails.renter.lastName} has requested to rent your item "${item.title}"`,
      relatedEntityType: 'reservation',
      relatedEntityId: reservation.id
    });

    res.status(201).json({
      success: true,
      message: 'Reservation request created successfully',
      data: {
        reservation: reservationWithDetails,
        priceInfo
      }
    });

  } catch (error) {
    console.error('Create reservation error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during reservation creation',
      error: error.message
    });
  }
};

/**
 * Automatically expire pending reservations after 48 hours
 */
exports.expirePendingReservations = async () => {
  try {
    // Find pending reservations older than 48 hours
    const cutoffTime = new Date();
    cutoffTime.setHours(cutoffTime.getHours() - 48); // 48 hours ago

    const expiredReservations = await Reservation.findAll({
      where: {
        status: 'pending',
        createdAt: {
          [Op.lt]: cutoffTime
        }
      }
    });

    const results = [];

    for (const reservation of expiredReservations) {
      // Update reservation status to expired
      await reservation.update({
        status: 'expired'
      });

      // Update calendar entries back to available
      await AvailabilityCalendar.update(
        { status: 'available', reservationId: null },
        {
          where: { reservationId: reservation.id }
        }
      );

      // Update item availability status
      const item = await Item.findByPk(reservation.itemId);
      if (item) {
        const futureBookedDays = await AvailabilityCalendar.count({
          where: {
            itemId: reservation.itemId,
            date: { [Op.gt]: new Date() }, // Future dates
            status: { [Op.in]: ['reserved', 'blocked_by_owner'] }
          }
        });

        await item.update({
          isAvailable: futureBookedDays === 0
        });
      }

      // Create notification for the renter
      await Notification.create({
        userId: reservation.renterId,
        type: 'reservation_expired',
        title: 'Reservation Expired',
        message: `Your reservation request for "${reservation.item.title}" has expired as the owner did not respond within 48 hours.`,
        relatedEntityType: 'reservation',
        relatedEntityId: reservation.id
      });

      results.push({
        reservationId: reservation.id,
        itemId: reservation.itemId,
        expiredAt: new Date()
      });

      console.log(`Expired reservation ${reservation.id} for item ${reservation.itemId}`);
    }

    return results;
  } catch (error) {
    console.error('Error expiring pending reservations:', error);
    throw error;
  }
};

/**
 * Get reservations that need expiration checking
 */
exports.getReservationsNeedingExpirationCheck = async (req, res) => {
  try {
    // This endpoint could be called by a scheduled job or cron
    const results = await exports.expirePendingReservations();

    res.status(200).json({
      success: true,
      message: `Checked and expired ${results.length} pending reservations`,
      data: { results }
    });
  } catch (error) {
    console.error('Get reservations expiration check error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during expiration check',
      error: error.message
    });
  }
};

/**
 * Get reservation requests for items owned by the current user
 */
exports.getMyReservationRequests = async (req, res) => {
  try {
    // Verify user is authenticated
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    const reservations = await Reservation.findAll({
      where: { ownerId: userId },
      include: [
        {
          model: Item,
          as: 'item',
          attributes: ['id', 'title', 'description']
        },
        {
          model: User,
          as: 'renter',
          attributes: ['id', 'firstName', 'lastName', 'email', 'averageRating']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json({
      success: true,
      data: { reservations }
    });

  } catch (error) {
    console.error('Get my reservation requests error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during reservation retrieval',
      error: error.message
    });
  }
};

/**
 * Get reservations made by the current user
 */
exports.getMyReservations = async (req, res) => {
  try {
    // Verify user is authenticated
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    const reservations = await Reservation.findAll({
      where: { renterId: userId },
      include: [
        {
          model: Item,
          as: 'item',
          attributes: ['id', 'title', 'description'],
          include: [{
            model: User,
            as: 'owner',
            attributes: ['id', 'firstName', 'lastName', 'averageRating']
          }]
        },
        {
          model: User,
          as: 'owner',
          attributes: ['id', 'firstName', 'lastName', 'email']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json({
      success: true,
      data: { reservations }
    });

  } catch (error) {
    console.error('Get my reservations error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during reservation retrieval',
      error: error.message
    });
  }
};

/**
 * Approve a reservation request
 */
exports.approveReservation = async (req, res) => {
  try {
    const { reservationId } = req.params;

    // Verify user is authenticated
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    // Find the reservation
    const reservation = await Reservation.findByPk(reservationId, {
      include: [{
        model: Item,
        as: 'item'
      }]
    });

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: 'Reservation not found'
      });
    }

    // Check if the user owns the item
    if (reservation.ownerId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only approve reservations for items you own'
      });
    }

    // Check if reservation is still pending
    if (reservation.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Reservation is not pending or already processed'
      });
    }

    // Update reservation status to pending_payment (following the pivoting decision in CC)
    await reservation.update({
      status: 'pending_payment',
      approvedAt: new Date()
    });

    // Update availability calendar to 'reserved' status (it's held for them)
    await AvailabilityCalendar.update(
      { status: 'reserved' },
      { 
        where: { 
          reservationId: reservation.id 
        } 
      }
    );

    // Update the item's availability status if needed
    const item = await Item.findByPk(reservation.itemId);
    if (item) {
      // Optionally update item availability based on reservations
      const futureReservations = await Reservation.count({
        where: {
          itemId: reservation.itemId,
          status: { [Op.in]: ['approved', 'active'] },
          endDate: { [Op.gt]: new Date() } // Future or ongoing reservations
        }
      });
      
      await item.update({
        isAvailable: futureReservations === 0
      });
    }

    // Create notification for the renter
    await Notification.create({
      userId: reservation.renterId,
      type: 'reservation_approved',
      title: 'Reservation Approved - Pending Payment',
      message: `Your reservation for "${reservation.item.title}" has been approved! Please arrange payment with the owner.`,
      relatedEntityType: 'reservation',
      relatedEntityId: reservation.id
    });

    res.status(200).json({
      success: true,
      message: 'Reservation approved successfully',
      data: { reservation }
    });

  } catch (error) {
    console.error('Approve reservation error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during reservation approval',
      error: error.message
    });
  }
};

/**
 * Reject a reservation request
 */
exports.rejectReservation = async (req, res) => {
  try {
    const { reservationId } = req.params;

    // Verify user is authenticated
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    // Find the reservation
    const reservation = await Reservation.findByPk(reservationId, {
      include: [{
        model: Item,
        as: 'item'
      }]
    });

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: 'Reservation not found'
      });
    }

    // Check if the user owns the item
    if (reservation.ownerId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only reject reservations for items you own'
      });
    }

    // Check if reservation is still pending
    if (reservation.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Reservation is not pending or already processed'
      });
    }

    // Update reservation status to rejected
    await reservation.update({
      status: 'rejected'
    });

    // Remove the pending approval calendar entries
    await AvailabilityCalendar.destroy({
      where: { reservationId: reservation.id }
    });

    // Check if item is still unavailable due to other reservations
    const item = await Item.findByPk(reservation.itemId);
    if (item) {
      const futureReservations = await Reservation.count({
        where: {
          itemId: reservation.itemId,
          status: { [Op.in]: ['approved', 'active'] },
          endDate: { [Op.gt]: new Date() } // Future or ongoing reservations
        }
      });
      
      await item.update({
        isAvailable: futureReservations === 0
      });
    }

    // Create notification for the renter
    await Notification.create({
      userId: reservation.renterId,
      type: 'reservation_rejected',
      title: 'Reservation Rejected',
      message: `Your reservation for "${reservation.item.title}" has been rejected.`,
      relatedEntityType: 'reservation',
      relatedEntityId: reservation.id
    });

    res.status(200).json({
      success: true,
      message: 'Reservation rejected successfully',
      data: { reservation }
    });

  } catch (error) {
    console.error('Reject reservation error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during reservation rejection',
      error: error.message
    });
  }
};

/**
 * Cancel a reservation (by renter)
 */
exports.cancelReservation = async (req, res) => {
  try {
    const { reservationId } = req.params;

    // Verify user is authenticated
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    // Find the reservation
    const reservation = await Reservation.findByPk(reservationId);

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: 'Reservation not found'
      });
    }

    // Check if the user made this reservation
    if (reservation.renterId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only cancel reservations you made'
      });
    }

    // Check if reservation can be cancelled (not completed or already cancelled)
    if (['completed', 'cancelled'].includes(reservation.status)) {
      return res.status(400).json({
        success: false,
        message: 'Reservation already completed or cancelled'
      });
    }

    const previousStatus = reservation.status;

    // Update reservation status to cancelled
    await reservation.update({
      status: 'cancelled',
      cancelledAt: new Date()
    });

    // If reservation was approved, update calendar back to available
    if (previousStatus === 'approved') {
      await AvailabilityCalendar.update(
        { status: 'available' },
        { 
          where: { 
            reservationId: reservation.id 
          } 
        }
      );

      // Update item availability
      const item = await Item.findByPk(reservation.itemId);
      if (item) {
        const futureReservations = await Reservation.count({
          where: {
            itemId: reservation.itemId,
            status: { [Op.in]: ['approved', 'active'] },
            endDate: { [Op.gt]: new Date() } // Future or ongoing reservations
          }
        });
        
        await item.update({
          isAvailable: futureReservations === 0
        });
      }
    } else if (previousStatus === 'pending') {
      // If it was pending, remove the calendar entries
      await AvailabilityCalendar.destroy({
        where: { reservationId: reservation.id }
      });
    }

    res.status(200).json({
      success: true,
      message: 'Reservation cancelled successfully',
      data: { reservation }
    });

  } catch (error) {
    console.error('Cancel reservation error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during reservation cancellation',
      error: error.message
    });
  }
};