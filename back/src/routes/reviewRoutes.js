const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const { authenticateToken, optionalAuth } = require('../middlewares/auth');

// Create a new review (requires authentication)
router.post('/', authenticateToken, reviewController.createReview);

// Get reviews for an item (public)
router.get('/item/:itemId', reviewController.getItemReviews);

// Get reviews for a user (public)
router.get('/user/:userId', reviewController.getUserReviews);

// Get reviews written by current user (requires authentication)
router.get('/my-reviews', authenticateToken, reviewController.getMyReviews);

module.exports = router;
