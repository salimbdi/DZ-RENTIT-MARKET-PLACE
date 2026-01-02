const express = require('express');
const {
  createRentalRequest,
  acceptRentalRequest,
  rejectRentalRequest,
  getOwnerRentalRequests,
  getRenterRentals,
  returnViaQR,
  getRentalQRCode
} = require('../controllers/rentalController');
const { authenticateToken } = require('../middlewares/authMiddleware');

const router = express.Router();


router.use(authenticateToken);


router.post('/request', createRentalRequest);


router.post('/accept', acceptRentalRequest);


router.post('/reject', rejectRentalRequest);


router.get('/owner', getOwnerRentalRequests);


router.get('/renter', getRenterRentals);

// Get QR Code for a rental (owner only)
router.get('/:rentalId/qr-code', getRentalQRCode);

// Return item via QR Code scan (renter only)
router.post('/:rentalId/return-via-qr', returnViaQR);

module.exports = router;