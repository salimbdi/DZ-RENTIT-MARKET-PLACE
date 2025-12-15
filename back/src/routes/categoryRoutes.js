const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

// Category routes
router.get('/', categoryController.getCategories);
router.get('/flat', categoryController.getCategoriesFlat);

module.exports = router;