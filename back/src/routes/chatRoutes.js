const express = require('express'); 
const { getOrCreateConversation, getUserConversations, getMessages } = require('../controllers/chatController');
const { authenticateToken } = require('../middlewares/authMiddleware');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

router.get('/conversations', getUserConversations);
router.post('/conversations', getOrCreateConversation);
router.get('/conversations/:conversationId/messages', getMessages);

module.exports = router;
