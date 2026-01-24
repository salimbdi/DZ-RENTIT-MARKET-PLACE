const { Review, User, Item, Reservation } = require('../models');
const { Op } = require('sequelize');

/**
 * Create a new review for an item
 */
exports.createReview = async (req, res) => {
  try {
    const { itemId, rating, comment } = req.body;
    const reviewerId = req.userId;

    if (!reviewerId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    if (!itemId || !rating) {
      return res.status(400).json({
        success: false,
        message: 'Item ID and rating are required'
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5'
      });
    }

    // Get the item to find the owner
    const item = await Item.findByPk(itemId);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    // Check if user is not the owner
    if (item.ownerId === reviewerId) {
      return res.status(400).json({
        success: false,
        message: 'You cannot review your own item'
      });
    }

    // Check if user has a completed reservation for this item (required to submit a review)
    const completedReservation = await Reservation.findOne({
      where: {
        itemId,
        renterId: reviewerId,
        status: 'completed'
      }
    });

    if (!completedReservation) {
      return res.status(400).json({
        success: false,
        message: 'You can only review items you have rented and completed'
      });
    }

    // Check if user already reviewed this item
    const existingReview = await Review.findOne({
      where: {
        itemId,
        reviewerId
      }
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this item'
      });
    }

    // Create the review
    const review = await Review.create({
      itemId,
      reviewerId,
      revieweeId: item.ownerId,
      rating,
      comment: comment || null,
      reviewType: 'item',
      reservationId: completedReservation.id
    });

    // Update item's average rating
    const itemReviews = await Review.findAll({
      where: { itemId, reviewType: 'item' }
    });

    const avgRating = itemReviews.reduce((sum, r) => sum + r.rating, 0) / itemReviews.length;
    await item.update({
      ratingAverage: avgRating,
      totalReviews: itemReviews.length
    });

    // Update owner's average rating
    const ownerReviews = await Review.findAll({
      where: { revieweeId: item.ownerId }
    });

    if (ownerReviews.length > 0) {
      const ownerAvgRating = ownerReviews.reduce((sum, r) => sum + r.rating, 0) / ownerReviews.length;
      await User.update(
        { averageRating: ownerAvgRating, totalRatings: ownerReviews.length },
        { where: { id: item.ownerId } }
      );
    }

    // Fetch the review with reviewer info
    const reviewWithUser = await Review.findByPk(review.id, {
      include: [{
        model: User,
        as: 'reviewer',
        attributes: ['id', 'firstName', 'lastName', 'profilePicture']
      }]
    });

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully',
      data: { review: reviewWithUser }
    });

  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during review creation',
      error: error.message
    });
  }
};

/**
 * Get all reviews for an item
 */
exports.getItemReviews = async (req, res) => {
  try {
    const { itemId } = req.params;

    const reviews = await Review.findAll({
      where: { itemId, reviewType: 'item' },
      include: [{
        model: User,
        as: 'reviewer',
        attributes: ['id', 'firstName', 'lastName', 'profilePicture']
      }],
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      data: { reviews }
    });

  } catch (error) {
    console.error('Get item reviews error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching reviews',
      error: error.message
    });
  }
};

/**
 * Get all reviews for a user (as reviewee)
 */
exports.getUserReviews = async (req, res) => {
  try {
    const { userId } = req.params;

    const reviews = await Review.findAll({
      where: { revieweeId: userId },
      include: [
        {
          model: User,
          as: 'reviewer',
          attributes: ['id', 'firstName', 'lastName', 'profilePicture']
        },
        {
          model: Item,
          as: 'item',
          attributes: ['id', 'title']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      data: { reviews }
    });

  } catch (error) {
    console.error('Get user reviews error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching reviews',
      error: error.message
    });
  }
};

/**
 * Get reviews written by the current user
 */
exports.getMyReviews = async (req, res) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    const reviews = await Review.findAll({
      where: { reviewerId: userId },
      include: [
        {
          model: Item,
          as: 'item',
          attributes: ['id', 'title'],
          include: [{
            model: User,
            as: 'owner',
            attributes: ['id', 'firstName', 'lastName']
          }]
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      data: { reviews }
    });

  } catch (error) {
    console.error('Get my reviews error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching reviews',
      error: error.message
    });
  }
};
