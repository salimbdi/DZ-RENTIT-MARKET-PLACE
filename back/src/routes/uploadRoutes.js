const express = require('express');
const { uploadProductImages } = require('../controllers/uploadController');
const { authenticateToken } = require('../middlewares/authMiddleware');

const router = express.Router();

// Upload product images
router.post('/images', authenticateToken, uploadProductImages);

module.exports = router;

