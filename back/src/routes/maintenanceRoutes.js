const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/reservationController');
const { authenticateToken } = require('../middlewares/auth'); // Assuming admin auth would be needed

// Maintenance routes - Auto-expiration of pending reservations
router.post('/expire-pending-reservations', reservationController.getReservationsNeedingExpirationCheck);

module.exports = router;