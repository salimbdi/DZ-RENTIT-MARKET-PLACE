const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { isAdmin } = require('../middlewares/auth');

// Admin dashboard routes
router.get('/stats', isAdmin, adminController.getPlatformStats);
router.get('/users', isAdmin, adminController.getAllUsers);
router.get('/users/:id', isAdmin, adminController.getUserById);
router.put('/users/:id/toggle-suspend', isAdmin, adminController.toggleUserSuspend);
router.put('/users/:id/verify', isAdmin, adminController.verifyUser);
router.put('/users/:id/role', isAdmin, adminController.updateUserRole);

// Item management
router.get('/items', isAdmin, adminController.getAllItems);
router.get('/items/:id', isAdmin, adminController.getItemById);
router.put('/items/:id/approve', isAdmin, adminController.approveItem);
router.put('/items/:id/reject', isAdmin, adminController.rejectItem);
router.put('/items/:id/toggle-approval', isAdmin, adminController.toggleItemApproval);
router.delete('/items/:id', isAdmin, adminController.deleteItem);

// Rental management
router.get('/rentals', isAdmin, adminController.getAllRentals);
router.get('/rentals/:id', isAdmin, adminController.getRentalById);

// Reports management
router.get('/reports', isAdmin, adminController.getAllReports);
router.get('/reports/:id', isAdmin, adminController.getReportById);
router.put('/reports/:id/resolve', isAdmin, adminController.resolveReport);
router.put('/reports/:id/reject', isAdmin, adminController.rejectReport);

// Verifications management
router.get('/verifications', isAdmin, adminController.getVerifications);
router.put('/verifications/:id/approve', isAdmin, adminController.approveVerification);
router.put('/verifications/:id/reject', isAdmin, adminController.rejectVerification);

// Analytics
router.get('/analytics', isAdmin, adminController.getAnalytics);

// Settings
router.get('/settings', isAdmin, adminController.getPlatformSettings);
router.put('/settings', isAdmin, adminController.updatePlatformSettings);

module.exports = router;