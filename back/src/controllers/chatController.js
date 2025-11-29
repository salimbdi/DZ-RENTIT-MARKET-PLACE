const { Conversation, Message, User } = require('../models');
const { Op } = require('sequelize');

/**
 * Get or create conversation between two users
 */
exports.getOrCreateConversation = async (req, res) => {
  try {
    const { participant2Id, rentalId, productId } = req.body;
    const participant1Id = req.userId;

    if (!participant2Id) {
      return res.status(400).json({
        success: false,
        message: 'Please provide participant2Id'
      });
    }

    // Check if conversation already exists
    let conversation = await Conversation.findOne({
      where: {
        [Op.or]: [
          { participant1Id, participant2Id },
          { participant1Id: participant2Id, participant2Id: participant1Id }
        ]
      }
    });

    // Create new conversation if doesn't exist
    if (!conversation) {
      conversation = await Conversation.create({
        participant1Id,
        participant2Id,
        rentalId: rentalId || null,
        productId: productId || null
      });
    }

    // Get messages for this conversation
    const messages = await Message.findAll({
      where: { conversationId: conversation.id },
      include: [{
        model: User,
        as: 'sender',
        attributes: ['id', 'firstName', 'lastName', 'email', 'profilePicture']
      }],
      order: [['createdAt', 'ASC']]
    });

    res.status(200).json({
      success: true,
      data: {
        conversation,
        messages
      }
    });

  } catch (error) {
    console.error('Get conversation error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

/**
 * Get all conversations for current user
 */
exports.getUserConversations = async (req, res) => {
  try {
    const userId = req.userId;

    const conversations = await Conversation.findAll({
      where: {
        [Op.or]: [
          { participant1Id: userId },
          { participant2Id: userId }
        ]
      },
      include: [
        {
          model: User,
          as: 'participant1',
          attributes: ['id', 'firstName', 'lastName', 'email', 'profilePicture']
        },
        {
          model: User,
          as: 'participant2',
          attributes: ['id', 'firstName', 'lastName', 'email', 'profilePicture']
        },
        {
          model: Message,
          as: 'messages',
          limit: 1,
          order: [['createdAt', 'DESC']],
          include: [{
            model: User,
            as: 'sender',
            attributes: ['id', 'firstName', 'lastName']
          }]
        }
      ],
      order: [['lastMessageAt', 'DESC']]
    });

    res.status(200).json({
      success: true,
      data: { conversations }
    });

  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

/**
 * Get messages for a conversation
 */
exports.getMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const userId = req.userId;

    // Verify user is part of this conversation
    const conversation = await Conversation.findOne({
      where: {
        id: conversationId,
        [Op.or]: [
          { participant1Id: userId },
          { participant2Id: userId }
        ]
      }
    });

    if (!conversation) {
      return res.status(403).json({
        success: false,
        message: 'Access denied to this conversation'
      });
    }

    const messages = await Message.findAll({
      where: { conversationId },
      include: [{
        model: User,
        as: 'sender',
        attributes: ['id', 'firstName', 'lastName', 'email', 'profilePicture']
      }],
      order: [['createdAt', 'ASC']]
    });

    res.status(200).json({
      success: true,
      data: { messages }
    });

  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};