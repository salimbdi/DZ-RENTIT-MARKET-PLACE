const { Message, User, Reservation, Item } = require('../models');
const { Op } = require('sequelize');

/**
 * Get all conversations (latest message per reservation/user)
 */
exports.getMyConversations = async (req, res) => {
  try {
    const userId = req.userId;

    // This is a simplified approach to get unique conversations based on reservationId
    // In a real app, you might want more complex grouping
    const messages = await Message.findAll({
      where: {
        [Op.or]: [{ senderId: userId }, { receiverId: userId }]
      },
      include: [
        {
          model: User,
          as: 'sender',
          attributes: ['id', 'firstName', 'lastName']
        },
        {
          model: User,
          as: 'receiver',
          attributes: ['id', 'firstName', 'lastName']
        },
        {
          model: Reservation,
          as: 'reservation',
          include: [{ model: Item, as: 'item', attributes: ['title'] }]
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    // Grouping by reservationId to show conversations
    const conversationsMap = new Map();
    messages.forEach(msg => {
      if (!conversationsMap.has(msg.reservationId)) {
        conversationsMap.set(msg.reservationId, msg);
      }
    });

    res.status(200).json({
      success: true,
      data: Array.from(conversationsMap.values())
    });
  } catch (error) {
    console.error('Error fetching conversations:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch conversations'
    });
  }
};

/**
 * Get messages for a specific reservation conversation
 */
exports.getConversationMessages = async (req, res) => {
  try {
    const { reservationId } = req.params;
    const userId = req.userId;

    const messages = await Message.findAll({
      where: {
        reservationId,
        [Op.or]: [{ senderId: userId }, { receiverId: userId }]
      },
      include: [
        {
          model: User,
          as: 'sender',
          attributes: ['id', 'firstName', 'lastName']
        }
      ],
      order: [['createdAt', 'ASC']]
    });

    res.status(200).json({
      success: true,
      data: messages
    });
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch messages'
    });
  }
};

/**
 * Send a new message
 */
exports.sendMessage = async (req, res) => {
  try {
    const { reservationId, receiverId, content } = req.body;
    const senderId = req.userId;

    if (!reservationId || !receiverId || !content) {
      return res.status(400).json({
        success: false,
        message: 'Reservation ID, receiver ID, and content are required'
      });
    }

    const message = await Message.create({
      reservationId,
      senderId,
      receiverId,
      content,
      isRead: false
    });

    // Load sender info for response
    const completeMessage = await Message.findByPk(message.id, {
      include: [{ model: User, as: 'sender', attributes: ['id', 'firstName', 'lastName'] }]
    });

    res.status(201).json({
      success: true,
      data: completeMessage
    });
  } catch (error) {
    console.error('Error sending message:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send message'
    });
  }
};
