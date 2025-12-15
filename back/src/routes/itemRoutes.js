const express = require('express');
const router = express.Router();
const itemController = require('../controllers/itemController');
const reservationController = require('../controllers/reservationController');
const { authenticateToken } = require('../middlewares/auth');

// Item routes
router.post('/', authenticateToken, itemController.createItem);
router.get('/', itemController.getItems);
router.get('/:id', itemController.getItemById);
router.put('/:id', authenticateToken, itemController.updateItem);
router.delete('/:id', authenticateToken, itemController.deleteItem);
router.get('/my-items', authenticateToken, itemController.getMyItems);

// Reservation routes
router.post('/reservations', authenticateToken, reservationController.createReservation);
router.get('/reservations/my-requests', authenticateToken, reservationController.getMyReservationRequests); // For owners to see requests
router.get('/reservations/my-reservations', authenticateToken, reservationController.getMyReservations); // For renters to see their reservations
router.put('/reservations/:reservationId/approve', authenticateToken, reservationController.approveReservation);
router.put('/reservations/:reservationId/reject', authenticateToken, reservationController.rejectReservation);
router.put('/reservations/:reservationId/cancel', authenticateToken, reservationController.cancelReservation);

module.exports = router;