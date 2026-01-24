const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');
const { authenticateToken } = require('../middlewares/auth');

router.get('/conversations', authenticateToken, messageController.getMyConversations);
router.get('/:reservationId', authenticateToken, messageController.getConversationMessages);
router.post('/', authenticateToken, messageController.sendMessage);

module.exports = router;
