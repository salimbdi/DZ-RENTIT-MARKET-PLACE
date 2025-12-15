const { Item, ItemPhoto, Category, User, AvailabilityCalendar, Reservation } = require('../models');
const { Op } = require('sequelize');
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
 * Get all items (catalog)
 */
exports.getItems = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, categoryId, sort = 'createdAt' } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    let whereClause = { isAvailable: true }; // Only show available items by default
    let includeClause = [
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
      }
    ];

    // Add search functionality
    if (search) {
      whereClause = {
        ...whereClause,
        [Op.or]: [
          { title: { [Op.iLike]: `%${search}%` } },
          { description: { [Op.iLike]: `%${search}%` } }
        ]
      };
    }

    // Add category filter
    if (categoryId) {
      whereClause.categoryId = categoryId;
    }

    // Query items with pagination
    const { count, rows: items } = await Item.findAndCountAll({
      where: whereClause,
      include: includeClause,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [[sort, 'DESC']]
    });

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
 * Get a specific item by ID
 */
exports.getItemById = async (req, res) => {
  try {
    const { id } = req.params;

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
    const { title, description, dailyPrice, depositAmount, address, city, wilaya, condition, categoryId, isAvailable } = req.body;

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
      isAvailable: isAvailable !== undefined ? isAvailable : undefined
    });

    // If there are new photos, add them
    if (req.files && req.files.length > 0) {
      const photoPromises = req.files.map((file, index) => 
        ItemPhoto.create({
          itemId: item.id,
          url: `/uploads/${file.filename}`,
          isPrimary: index === 0 && !item.photos?.length, // Make first new photo primary if no photos exist
          orderIndex: (item.photos?.length || 0) + index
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