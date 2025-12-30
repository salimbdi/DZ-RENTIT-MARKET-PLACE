const express = require('express');
const {
  verifyAdminPassword,
  getReturnedProducts,
  getAuditLogs,
  getAllUsers
} = require('../controllers/adminController');

const router = express.Router();

router.post('/verify', verifyAdminPassword);
router.get('/returned-products', getReturnedProducts);
router.get('/audit-logs', getAuditLogs);
router.get('/users', getAllUsers);

module.exports = router;