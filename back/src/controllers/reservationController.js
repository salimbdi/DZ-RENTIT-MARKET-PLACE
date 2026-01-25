const { sequelize, Item, Reservation, AvailabilityCalendar, User, Notification } = require('../models');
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
  let transaction;

  try {
    transaction = await sequelize.transaction();
    const { itemId, startDate, endDate, notes } = req.body;

    // Verify user is authenticated
    const userId = req.userId;
    if (!userId) {
      if (transaction) await transaction.rollback();
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    // Validate required fields
    if (!itemId || !startDate || !endDate) {
      if (transaction) await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'Item ID, start date, and end date are required'
      });
    }

    // Check if item exists and is available
    const item = await Item.findByPk(itemId, { transaction });
    if (!item) {
      if (transaction) await transaction.rollback();
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    // Ensure the user is not trying to rent their own item
    if (item.ownerId === userId) {
      if (transaction) await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'You cannot rent your own item'
      });
    }

    // Validate dates
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      if (transaction) await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'Invalid date format'
      });
    }

    if (end <= start) {
      if (transaction) await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'End date must be after start date'
      });
    }

    // Check availability for each day in the range
    // Using SELECT FOR UPDATE to lock the rows and prevent race conditions
    // We fetch ALL entries for the range to handle "available" rows correctly
    const existingEntries = await AvailabilityCalendar.findAll({
      where: {
        itemId,
        date: {
          [Op.between]: [start, end]
        }
      },
      transaction,
      lock: Sequelize.Transaction.LOCK.UPDATE
    });

    // Check for unavailable dates (reserved or blocked)
    const unavailableDates = existingEntries.filter(entry =>
      ['reserved', 'blocked_by_owner'].includes(entry.status)
    );

    if (unavailableDates.length > 0) {
      if (transaction) await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'Some dates are not available for reservation',
        unavailableDates: unavailableDates.map(date => date.date)
      });
    }

    // Check for pending approvals
    const pendingApprovals = existingEntries.filter(entry => entry.status === 'pending_approval');

    if (pendingApprovals.length > 0) {
      if (transaction) await transaction.rollback();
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

    // Create or update availability calendar entries
    const calendarPromises = [];
    const currentDate = new Date(start);

    // Map existing entries by date string for easy lookup
    const existingEntriesMap = new Map();
    existingEntries.forEach(entry => {
      // Format date to YYYY-MM-DD to match
      const dateStr = new Date(entry.date).toISOString().split('T')[0];
      existingEntriesMap.set(dateStr, entry);
    });

    while (currentDate <= end) {
      const dateStr = currentDate.toISOString().split('T')[0];
      const existingEntry = existingEntriesMap.get(dateStr);

      if (existingEntry) {
        // Update existing entry
        calendarPromises.push(
          existingEntry.update({
            status: 'pending_approval',
            reservationId: reservation.id
          }, { transaction })
        );
      } else {
        // Create new entry
        calendarPromises.push(
          AvailabilityCalendar.create({
            itemId,
            date: new Date(currentDate),
            status: 'pending_approval',
            reservationId: reservation.id
          }, { transaction })
        );
      }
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
    // Rollback transaction if it exists
    if (transaction) {
      try {
        await transaction.rollback();
      } catch (rollbackError) {
        console.error('Error rolling back transaction:', rollbackError);
      }
    }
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

    // Update reservation status to approved
    await reservation.update({
      status: 'approved',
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
      title: 'Reservation Approved',
      message: `Your request was accepted by the owner.`,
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
      message: `Your request was rejected by the owner.`,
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

/**
 * Complete a reservation (via QR scan)
 */
exports.completeReservation = async (req, res) => {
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

    // Check if the user is the renter (Security Check)
    // The requirement says "Ahmed (Renter) scans the code". So the logged-in user MUST be the renter.
    if (reservation.renterId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Only the renter can complete the reservation via QR scan'
      });
    }

    // Check if reservation is active or approved
    if (!['active', 'approved'].includes(reservation.status)) {
      return res.status(400).json({
        success: false,
        message: 'Reservation is not active and cannot be completed'
      });
    }

    // Update reservation status to completed
    await reservation.update({
      status: 'completed',
      completedAt: new Date()
    });

    // Free up availability for future dates
    // If returned early, we should free up the remaining blocked days?
    // "In calendar_days, the next day becomes available automatically."
    // We will find all calendar entries for this reservation that are in the future relative to NOW, and set them to available.
    // Actually, we should set ALL entries linked to this reservation to 'available' status IF we want to free them up? 
    // No, historical entries (past) should probably remain 'reserved' for record-keeping? 
    // But the AvailabilityCalendar table is mainly for *future* availability checks. 
    // If we mark past days as 'available', it doesn't matter much.
    // However, to be safe and strictly follow "next day becomes available":

    // We update all calendar entries associated with this reservation to remove the reservation link and set status to available
    // OR just update the entries that are AFTER today.
    // Let's stick to the simplest interpretation first: The *item* becomes available.
    // The calendar dates specific to this reservation are currently marked 'reserved'.
    // We should probably remove the link `reservationId` so they are free? 
    // Wait, if we remove `reservationId`, we lose the history in the calendar table.
    // But `Reservation` table keeps the history. `AvailabilityCalendar` is for availability.

    // Strategy: Update all calendar entries for this reservation to available, 
    // effectively "releasing" the days.
    await AvailabilityCalendar.update(
      { status: 'available', reservationId: null },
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
          id: { [Op.ne]: reservationId }, // Exclude current one
          endDate: { [Op.gt]: new Date() } // Future or ongoing reservations
        }
      });

      await item.update({
        isAvailable: futureReservations === 0
      });
    }

    // Notification for Owner
    await Notification.create({
      userId: reservation.ownerId,
      type: 'system', // or new type 'reservation_completed'
      title: 'Rental Completed',
      message: `The rental for "${reservation.item.title}" has been completed and the item returned.`,
      relatedEntityType: 'reservation',
      relatedEntityId: reservation.id
    });

    res.status(200).json({
      success: true,
      message: 'Reservation completed successfully',
      data: { reservation }
    });

  } catch (error) {
    console.error('Complete reservation error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during reservation completion',
      error: error.message
    });
  }
};