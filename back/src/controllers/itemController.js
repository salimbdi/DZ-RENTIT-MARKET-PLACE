const { Item, ItemPhoto, Category, User, AvailabilityCalendar, Reservation } = require('../models');
const { Op, Sequelize } = require('sequelize');
const path = require('path');
const fs = require('fs');

/**
 * Create a new item
 */
exports.createItem = async (req, res) => {
  try {
    const { title, description, dailyPrice, depositAmount, address, city, wilaya, condition, categoryId } = req.body;

    // Verify user is authenticated
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    // Validate required fields
    if (!title || !description || !dailyPrice || !categoryId) {
      return res.status(400).json({
        success: false,
        message: 'Title, description, daily price, and category ID are required'
      });
    }

    // Check if category exists
    const category = await Category.findByPk(categoryId);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    // Create the item
    const item = await Item.create({
      ownerId: userId,
      categoryId,
      title,
      description,
      dailyPrice: parseFloat(dailyPrice),
      depositAmount: parseFloat(depositAmount) || 0,
      address,
      city,
      wilaya,
      condition,
      isAvailable: true
    });

    // If there are uploaded photos, add them
    if (req.files && req.files.length > 0) {
      const photoPromises = req.files.map((file, index) => 
        ItemPhoto.create({
          itemId: item.id,
          url: `/uploads/${file.filename}`,
          isPrimary: index === 0,
          orderIndex: index
        })
      );
      await Promise.all(photoPromises);
    }

    // Include photos in the response
    const itemWithPhotos = await Item.findByPk(item.id, {
      include: [{
        model: ItemPhoto,
        as: 'photos',
        attributes: ['id', 'url', 'isPrimary', 'orderIndex']
      }, {
        model: Category,
        as: 'category',
        attributes: ['id', 'name', 'slug']
      }, {
        model: User,
        as: 'owner',
        attributes: ['id', 'firstName', 'lastName', 'email', 'averageRating', 'totalRatings']
      }]
    });

    res.status(201).json({
      success: true,
      message: 'Item created successfully',
      data: { item: itemWithPhotos }
    });

  } catch (error) {
    console.error('Create item error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during item creation',
      error: error.message
    });
  }
};

/**
 * Get all items with advanced search and filtering
 */
exports.getItems = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, categoryId, sort = 'createdAt',
           sortOrder = 'DESC', minPrice, maxPrice, wilaya, city, minDate, maxDate } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    // Build where clause
    let whereClause = {}; // Allow showing unavailable for more complex filtering if needed

    // Add availability filter, but make it more flexible based on calendar
    // If specific dates are provided, check calendar availability
    if (minDate || maxDate) {
      // When specific dates are requested, we need to check calendar for availability
      // This is a more complex query that would need to check that no conflicting
      // reservations exist for the requested date range
      const startRequest = minDate ? new Date(minDate) : null;
      const endRequest = maxDate ? new Date(maxDate) : null;

      // Basic availability check - if no specific dates, just show available items
      if (!startRequest && !endRequest) {
        whereClause.isAvailable = true;
      }
    } else {
      // Default to showing only available items if no specific date range requested
      whereClause.isAvailable = true;
    }

    // Add search functionality
    if (search) {
      whereClause[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } }
      ];
    }

    // Add category filter - now supports category hierarchies
    if (categoryId) {
      // Also include subcategories
      const childCategories = await Category.findAll({
        where: { parentId: categoryId },
        attributes: ['id']
      });

      const categoryIds = [categoryId];
      childCategories.forEach(cat => categoryIds.push(cat.id));

      whereClause.categoryId = {
        [Op.in]: categoryIds
      };
    }

    // Add price range filter
    if (minPrice || maxPrice) {
      whereClause.dailyPrice = {};
      if (minPrice) {
        whereClause.dailyPrice[Op.gte] = parseFloat(minPrice);
      }
      if (maxPrice) {
        whereClause.dailyPrice[Op.lte] = parseFloat(maxPrice);
      }
    }

    // Add location filter
    if (wilaya) {
      whereClause.wilaya = { [Op.iLike]: `%${wilaya}%` };
    }
    if (city) {
      whereClause.city = { [Op.iLike]: `%${city}%` };
    }

    // Define the order clause
    let orderClause = [];
    if (sort && sort !== 'random') {
      orderClause = [[sort, sortOrder]];
    } else if (sort === 'random') {
      // Random ordering (PostgreSQL specific)
      orderClause = [Sequelize.literal('RANDOM()')];
    } else {
      orderClause = [['createdAt', 'DESC']];
    }

    // Include associations
    const includeClause = [
      {
        model: ItemPhoto,
        as: 'photos',
        attributes: ['id', 'url', 'isPrimary'],
        required: false
      },
      {
        model: Category,
        as: 'category',
        attributes: ['id', 'name', 'slug']
      },
      {
        model: User,
        as: 'owner',
        attributes: ['id', 'firstName', 'lastName', 'averageRating', 'totalRatings']
      },
      {
        model: AvailabilityCalendar,
        as: 'availabilityCalendar',
        attributes: ['id', 'date', 'status'],
        where: {
          // Only include calendar entries for requested date range or future dates
          date: {
            [Op.gte]: minDate ? new Date(minDate) : new Date()
          }
        },
        required: false
      }
    ];

    // Query items with pagination
    let queryOptions = {
      where: whereClause,
      include: includeClause,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: orderClause
    };

    // If date range is specified, we need to filter out items that are not available during that range
    if (minDate || maxDate) {
      // We need a more complex query to check availability during the requested date range
      const startDateFilter = minDate ? new Date(minDate) : new Date();
      const endDateFilter = maxDate ? new Date(maxDate) : new Date(startDateFilter);
      if (!maxDate) {
        // If only minDate is provided, check for 1 day
        endDateFilter.setDate(startDateFilter.getDate() + 1);
      }

      // Get all items and then filter by availability (this is not optimal for performance but works for now)
      // In a production system, this would need optimization
      const allMatchingItems = await Item.findAll(queryOptions);

      // For each item, check if it's available during the requested date range
      const availableItems = [];
      for (const item of allMatchingItems) {
        const isAvailableDuringRange = await checkItemAvailabilityForDateRange(item.id, startDateFilter, endDateFilter);
        if (isAvailableDuringRange) {
          availableItems.push(item);
        }
      }

      // Apply pagination to the filtered results
      const startIdx = parseInt(offset);
      const endIdx = Math.min(startIdx + parseInt(limit), availableItems.length);
      const paginatedItems = availableItems.slice(startIdx, endIdx);
      const totalCount = availableItems.length;

      res.status(200).json({
        success: true,
        data: {
          items: paginatedItems,
          pagination: {
            total: totalCount,
            page: parseInt(page),
            pages: Math.ceil(totalCount / parseInt(limit)),
            limit: parseInt(limit)
          }
        }
      });
    } else {
      // Standard query without date filtering
      const { count, rows: items } = await Item.findAndCountAll(queryOptions);

      res.status(200).json({
        success: true,
        data: {
          items,
          pagination: {
            total: count,
            page: parseInt(page),
            pages: Math.ceil(count / parseInt(limit)),
            limit: parseInt(limit)
          }
        }
      });
    }

  } catch (error) {
    console.error('Get items error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during item retrieval',
      error: error.message
    });
  }
};

/**
 * Helper function to check if an item is available during a specific date range
 */
async function checkItemAvailabilityForDateRange(itemId, startDate, endDate) {
  // Find any calendar entries that conflict with the requested date range
  const conflictingEntries = await AvailabilityCalendar.findAll({
    where: {
      itemId: itemId,
      date: {
        [Op.between]: [startDate, endDate]
      },
      status: {
        [Op.in]: ['reserved', 'blocked_by_owner']
      }
    }
  });

  // If there are any conflicting entries, the item is not available for the entire range
  return conflictingEntries.length === 0;
}

/**
 * Get a specific item by ID
 */
exports.getItemById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate UUID format to prevent database errors
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID format'
      });
    }

    const item = await Item.findByPk(id, {
      include: [
        {
          model: ItemPhoto,
          as: 'photos',
          attributes: ['id', 'url', 'isPrimary', 'orderIndex'],
          order: [['orderIndex', 'ASC']]
        },
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'slug']
        },
        {
          model: User,
          as: 'owner',
          attributes: ['id', 'firstName', 'lastName', 'email', 'averageRating', 'totalRatings']
        }
      ]
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    res.status(200).json({
      success: true,
      data: { item }
    });

  } catch (error) {
    console.error('Get item by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during item retrieval',
      error: error.message
    });
  }
};

/**
 * Update an item
 */
exports.updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, dailyPrice, depositAmount, address, city, wilaya, condition, categoryId, isAvailable, photosToDelete } = req.body;

    // Verify user is authenticated
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    // Find the item
    const item = await Item.findByPk(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    // Check if the user owns the item
    if (item.ownerId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only update items you own'
      });
    }

    // Update the item
    await item.update({
      title,
      description,
      dailyPrice: dailyPrice ? parseFloat(dailyPrice) : undefined,
      depositAmount: depositAmount ? parseFloat(depositAmount) : undefined,
      address,
      city,
      wilaya,
      condition,
      categoryId,
      isAvailable: isAvailable !== undefined ? (isAvailable === 'true' || isAvailable === true) : undefined
    });

    // Handle photo deletions
    if (photosToDelete) {
      try {
        const photoIdsToDelete = JSON.parse(photosToDelete);
        if (Array.isArray(photoIdsToDelete) && photoIdsToDelete.length > 0) {
          await ItemPhoto.destroy({
            where: {
              id: photoIdsToDelete,
              itemId: item.id // Ensure we only delete photos belonging to this item
            }
          });
        }
      } catch (parseError) {
        console.error('Error parsing photosToDelete:', parseError);
      }
    }

    // If there are new photos, add them
    if (req.files && req.files.length > 0) {
      // Get current photo count after deletions
      const existingPhotosCount = await ItemPhoto.count({ where: { itemId: item.id } });
      
      const photoPromises = req.files.map((file, index) => 
        ItemPhoto.create({
          itemId: item.id,
          url: `/uploads/${file.filename}`,
          isPrimary: existingPhotosCount === 0 && index === 0, // Make first new photo primary if no photos exist
          orderIndex: existingPhotosCount + index
        })
      );
      await Promise.all(photoPromises);
    }

    // Get updated item with photos
    const updatedItem = await Item.findByPk(id, {
      include: [{
        model: ItemPhoto,
        as: 'photos',
        attributes: ['id', 'url', 'isPrimary', 'orderIndex']
      }, {
        model: Category,
        as: 'category',
        attributes: ['id', 'name', 'slug']
      }]
    });

    res.status(200).json({
      success: true,
      message: 'Item updated successfully',
      data: { item: updatedItem }
    });

  } catch (error) {
    console.error('Update item error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during item update',
      error: error.message
    });
  }
};

/**
 * Delete an item
 */
exports.deleteItem = async (req, res) => {
  try {
    const { id } = req.params;

    // Verify user is authenticated
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    // Find the item
    const item = await Item.findByPk(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    // Check if the user owns the item
    if (item.ownerId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only delete items you own'
      });
    }

    // Delete associated photos first
    await ItemPhoto.destroy({ where: { itemId: id } });

    // Delete the item
    await item.destroy();

    res.status(200).json({
      success: true,
      message: 'Item deleted successfully'
    });

  } catch (error) {
    console.error('Delete item error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during item deletion',
      error: error.message
    });
  }
};

/**
 * Get items owned by the current user
 */
exports.getMyItems = async (req, res) => {
  try {
    // Verify user is authenticated
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    const items = await Item.findAll({
      where: { ownerId: userId },
      include: [
        {
          model: ItemPhoto,
          as: 'photos',
          attributes: ['id', 'url', 'isPrimary'],
          required: false
        },
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'slug']
        },
        {
          model: Reservation,
          as: 'reservations',
          attributes: ['id', 'startDate', 'endDate', 'status', 'totalPrice'],
          required: false
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json({
      success: true,
      data: { items }
    });

  } catch (error) {
    console.error('Get my items error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during item retrieval',
      error: error.message
    });
  }
};

/**
 * Block dates for an item (mark as unavailable for owner's personal use)
 */
exports.blockItemDates = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { startDate, endDate, reason } = req.body;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    // Validate required fields
    if (!itemId || !startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: 'Item ID, start date, and end date are required'
      });
    }

    // Check if item exists and is owned by the user
    const item = await Item.findByPk(itemId);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    if (item.ownerId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only block dates for items you own'
      });
    }

    // Validate dates
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Invalid date format'
      });
    }

    if (end < start) {
      return res.status(400).json({
        success: false,
        message: 'End date cannot be before start date'
      });
    }

    // Check for overlapping blocked dates or existing reservations
    const conflictingEntries = await AvailabilityCalendar.findAll({
      where: {
        itemId,
        date: {
          [Op.between]: [start, end]
        },
        status: {
          [Op.in]: ['reserved', 'blocked_by_owner']
        }
      }
    });

    if (conflictingEntries.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Some dates are already reserved or blocked and cannot be blocked',
        conflictingDates: conflictingEntries.map(entry => entry.date)
      });
    }

    // Create availability calendar entries for blocked dates
    const calendarPromises = [];
    const currentDate = new Date(start);

    while (currentDate <= end) {
      // Check if there's already a calendar entry for this date
      const existingEntry = await AvailabilityCalendar.findOne({
        where: {
          itemId,
          date: new Date(currentDate)
        }
      });

      if (existingEntry) {
        // Update existing entry
        await existingEntry.update({
          status: 'blocked_by_owner',
          reservationId: null // Ensure no reservation is linked
        });
      } else {
        // Create new calendar entry
        calendarPromises.push(
          AvailabilityCalendar.create({
            itemId,
            date: new Date(currentDate),
            status: 'blocked_by_owner',
            reservationId: null
          })
        );
      }

      currentDate.setDate(currentDate.getDate() + 1);
    }

    // Process the promises if there are any new entries to create
    if (calendarPromises.length > 0) {
      await Promise.all(calendarPromises);
    }

    // Update item availability status if needed
    const futureBookedDays = await AvailabilityCalendar.count({
      where: {
        itemId,
        date: { [Op.gt]: new Date() }, // Future dates
        status: { [Op.in]: ['reserved', 'blocked_by_owner'] }
      }
    });

    // Update item availability based on calendar status
    await item.update({
      isAvailable: futureBookedDays === 0
    });

    res.status(200).json({
      success: true,
      message: `Dates successfully blocked for item "${item.title}"`
    });

  } catch (error) {
    console.error('Block item dates error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during date blocking',
      error: error.message
    });
  }
};

/**
 * Unblock dates for an item (mark as available)
 */
exports.unblockItemDates = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { startDate, endDate } = req.body;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    // Validate required fields
    if (!itemId || !startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: 'Item ID, start date, and end date are required'
      });
    }

    // Check if item exists and is owned by the user
    const item = await Item.findByPk(itemId);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    if (item.ownerId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only unblock dates for items you own'
      });
    }

    // Validate dates
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Invalid date format'
      });
    }

    if (end < start) {
      return res.status(400).json({
        success: false,
        message: 'End date cannot be before start date'
      });
    }

    // Update calendar entries from blocked to available
    const [updatedRowsCount] = await AvailabilityCalendar.update(
      { status: 'available' },
      {
        where: {
          itemId,
          date: {
            [Op.between]: [start, end]
          },
          status: 'blocked_by_owner'
        }
      }
    );

    // Update item availability based on calendar status
    const futureBookedDays = await AvailabilityCalendar.count({
      where: {
        itemId,
        date: { [Op.gt]: new Date() }, // Future dates
        status: { [Op.in]: ['reserved', 'blocked_by_owner'] }
      }
    });

    await item.update({
      isAvailable: futureBookedDays === 0
    });

    res.status(200).json({
      success: true,
      message: `Successfully unblocked ${updatedRowsCount} dates for item "${item.title}"`
    });

  } catch (error) {
    console.error('Unblock item dates error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during date unblocking',
      error: error.message
    });
  }
};

/**
 * Get availability calendar for an item
 */
exports.getItemAvailability = async (req, res) => {
  try {
    const { itemId } = req.params;

    // Check if item exists
    const item = await Item.findByPk(itemId);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    // Get availability calendar for the item
    const availabilityCalendar = await AvailabilityCalendar.findAll({
      where: { itemId },
      order: [['date', 'ASC']]
    });

    res.status(200).json({
      success: true,
      data: { availabilityCalendar }
    });

  } catch (error) {
    console.error('Get item availability error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during availability retrieval',
      error: error.message
    });
  }
};