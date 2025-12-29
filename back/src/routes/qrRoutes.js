const express = require('express');
const { generateRentalQR, verifyQRCode } = require('../controllers/qrController');
const { authenticateToken } = require('../middlewares/authMiddleware');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

router.post('/generate', generateRentalQR);
router.post('/verify', verifyQRCode);

module.exports = router;
