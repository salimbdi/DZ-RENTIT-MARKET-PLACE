const express = require('express'); 
const { getOrCreateConversation, getUserConversations, getMessages, getOrCreateConversationByProduct } = require('../controllers/chatController');
const { authenticateToken } = require('../middlewares/authMiddleware');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

router.get('/conversations', getUserConversations);
router.post('/conversations', getOrCreateConversation);
router.get('/conversations/:conversationId/messages', getMessages);
router.get('/product/:productId/conversation', getOrCreateConversationByProduct);

module.exports = router;