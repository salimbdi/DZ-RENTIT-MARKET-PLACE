const express = require('express');
const router = express.Router();
const itemController = require('../controllers/itemController');
const reservationController = require('../controllers/reservationController');
const { authenticateToken } = require('../middlewares/auth');

// Import multer for file uploads
const multer = require('multer');
const path = require('path');

// Configure multer for item photo uploads
const itemPhotoStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Create uploads directory if it doesn't exist
    const uploadDir = './uploads';
    const fs = require('fs');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Generate unique filename for the photo
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'item-photo-' + uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({
  storage: itemPhotoStorage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit per file
    files: 10 // Maximum 10 files
  },
  fileFilter: (req, file, cb) => {
    // Accept only image files
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Item routes
router.post('/', authenticateToken, upload.array('photos', 10), itemController.createItem);
router.get('/', itemController.getItems);

// My items routes - MUST be before /:id to avoid treating "my-items" as an ID
router.get('/my-items', authenticateToken, itemController.getMyItems);
router.get('/my/items', authenticateToken, itemController.getMyItems);

// Parameterized routes
router.get('/:id', itemController.getItemById);
router.put('/:id', authenticateToken, upload.array('photos', 10), itemController.updateItem);
router.delete('/:id', authenticateToken, itemController.deleteItem);

// Reservation routes
router.post('/reservations', authenticateToken, reservationController.createReservation);
router.get('/reservations/my-requests', authenticateToken, reservationController.getMyReservationRequests); // For owners to see requests
router.get('/reservations/my-reservations', authenticateToken, reservationController.getMyReservations); // For renters to see their reservations
router.put('/reservations/:reservationId/approve', authenticateToken, reservationController.approveReservation);
router.put('/reservations/:reservationId/reject', authenticateToken, reservationController.rejectReservation);
router.put('/reservations/:reservationId/cancel', authenticateToken, reservationController.cancelReservation);
router.put('/reservations/:reservationId/complete', authenticateToken, reservationController.completeReservation);

// Item availability and date blocking routes
router.post('/:id/block-dates', authenticateToken, itemController.blockItemDates); // Block dates for personal use
router.post('/:id/unblock-dates', authenticateToken, itemController.unblockItemDates); // Unblock dates
router.get('/:id/availability', itemController.getItemAvailability); // Get item availability calendar

module.exports = router;
