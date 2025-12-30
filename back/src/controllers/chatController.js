const { Conversation, Message, User } = require('../models');
const { Op } = require('sequelize');
const crypto = require('crypto');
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

    if (participant1Id === participant2Id) {
      return res.status(400).json({
        success: false,
        message: 'You cannot create a conversation with yourself'
      });
    }

    // Validate users exist in Supabase (authoritative users table)
    try {
      const { supabase } = require('../config/supabase');
      const { data: user1, error: user1Error } = await supabase
        .from('users')
        .select('id')
        .eq('id', participant1Id)
        .single();
      const { data: user2, error: user2Error } = await supabase
        .from('users')
        .select('id')
        .eq('id', participant2Id)
        .single();

      if (user1Error || !user1) {
        return res.status(404).json({
          success: false,
          message: `User ${participant1Id} not found`
        });
      }

      if (user2Error || !user2) {
        return res.status(404).json({
          success: false,
          message: `User ${participant2Id} not found`
        });
      }
    } catch (validationError) {
      // If Supabase is not configured or network fails, return clear error
      return res.status(500).json({
        success: false,
        message: 'Database connection error',
        error: validationError.message
      });
    }

    // Check if conversation already exists (with or without productId)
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
    } else {
      // Update existing conversation with productId if provided and not already set
      if (productId && !conversation.productId) {
        await conversation.update({ productId });
        await conversation.reload();
      }
      if (rentalId && !conversation.rentalId) {
        await conversation.update({ rentalId });
        await conversation.reload();
      }
    }

    // Get messages for this conversation
    const messages = await Message.findAll({
      where: { conversationId: conversation.id },
      include: [{
        model: User,
        as: 'sender',
        attributes: ['id', 'firstName', 'lastName', 'email', 'profilePicture']
      }],
     order: [['created_at', 'ASC']] 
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

    // Get all conversations for the user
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
          attributes: ['id', 'firstName', 'lastName', 'email', 'profilePicture'],
          required: false
        },
        {
          model: User,
          as: 'participant2',
          attributes: ['id', 'firstName', 'lastName', 'email', 'profilePicture'],
          required: false
        }
      ],
      order: [
        ['lastMessageAt', 'DESC'],
        ['createdAt', 'DESC']
      ]
    });

    // Get the last message for each conversation separately
    // This avoids complex ordering issues with SQLite
    const conversationsWithMessages = await Promise.all(
      conversations.map(async (conversation) => {
        const lastMessage = await Message.findOne({
          where: { conversationId: conversation.id },
          include: [{
            model: User,
            as: 'sender',
            attributes: ['id', 'firstName', 'lastName'],
            required: false
          }],
        order: [['created_at', 'DESC']],
        });

        // Convert to plain object and add messages array
        const conversationData = conversation.toJSON();
        conversationData.messages = lastMessage ? [lastMessage.toJSON()] : [];

        return conversationData;
      })
    );

    res.status(200).json({
      success: true,
      data: { conversations: conversationsWithMessages }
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
    order: [['created_at', 'ASC']]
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

/**
 * Get or create conversation by product ID and owner ID
 * Used when clicking "Chat" button on item details page
 */
exports.getOrCreateConversationByProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const renterId = req.userId;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: 'Please provide productId'
      });
    }

    if (!renterId) {
      return res.status(401).json({
        success: false,
        message: 'User not authenticated'
      });
    }

    // Get product owner from Supabase (since products are in Supabase)
    const { supabase } = require('../config/supabase');
    
    if (!supabase) {
      return res.status(500).json({
        success: false,
        message: 'Database connection error'
      });
    }

    const { data: product, error: productError } = await supabase
      .from('products')
      .select('owner_id, title, product_id')
      .eq('product_id', productId)
      .single();

    if (productError) {
      console.error('Supabase product query error:', productError);
      return res.status(404).json({
        success: false,
        message: 'Product not found',
        error: productError.message
      });
    }

    if (!product || !product.owner_id) {
      return res.status(404).json({
        success: false,
        message: 'Product not found or has no owner'
      });
    }

    const ownerId = product.owner_id;

    if (ownerId === renterId) {
      return res.status(400).json({
        success: false,
        message: 'You cannot chat with yourself'
      });
    }

    // Check if conversation already exists
    let conversation = null;
    try {
      conversation = await Conversation.findOne({
        where: {
          productId: productId,
          [Op.or]: [
            { participant1Id: renterId, participant2Id: ownerId },
            { participant1Id: ownerId, participant2Id: renterId }
          ]
        }
      });
      
      if (conversation) {
        console.log('✅ Found existing conversation:', conversation.id);
      }
    } catch (conversationError) {
      console.error('❌ Error finding conversation:', conversationError);
      console.error('Error details:', {
        message: conversationError.message,
        stack: conversationError.stack
      });
      // Continue to create new conversation
    }

    // Create new conversation if doesn't exist
    if (!conversation) {
      try {
        // Generate UUID for conversation id
        const crypto = require('crypto');
        const conversationId = crypto.randomUUID();
        
        conversation = await Conversation.create({
          id: conversationId,
          participant1Id: renterId,
          participant2Id: ownerId,
          productId: productId
        });
        
        console.log('✅ Conversation created successfully:', conversation.id);
      } catch (createError) {
        console.error('❌ Error creating conversation:', createError);
        console.error('Error details:', {
          message: createError.message,
          stack: createError.stack,
          name: createError.name
        });
        return res.status(500).json({
          success: false,
          message: 'Failed to create conversation',
          error: createError.message || 'Unknown error occurred',
          details: process.env.NODE_ENV === 'development' ? createError.stack : undefined
        });
      }
    }

    // Get the other participant info from Supabase (users are in Supabase)
    const otherParticipantId = conversation.participant1Id === renterId 
      ? conversation.participant2Id 
      : conversation.participant1Id;
    
    // Try to get user from Supabase first
    let otherParticipant = null;
    try {
      const { data: supabaseUser, error: userError } = await supabase
        .from('users')
        .select('id, first_name, last_name, email, profile_picture')
        .eq('id', otherParticipantId)
        .single();

      if (!userError && supabaseUser) {
        otherParticipant = {
          id: supabaseUser.id,
          firstName: supabaseUser.first_name,
          lastName: supabaseUser.last_name,
          email: supabaseUser.email,
          profilePicture: supabaseUser.profile_picture
        };
      } else {
        // Fallback to Sequelize User model if Supabase fails
        try {
          const sequelizeUser = await User.findByPk(otherParticipantId, {
            attributes: ['id', 'firstName', 'lastName', 'email', 'profilePicture']
          });
          if (sequelizeUser) {
            otherParticipant = sequelizeUser.toJSON ? sequelizeUser.toJSON() : sequelizeUser;
          }
        } catch (sequelizeError) {
          console.error('Error fetching user from Sequelize:', sequelizeError);
        }
      }
    } catch (error) {
      console.error('Error fetching user:', error);
    }

    // Get messages for this conversation
    let messages = [];
    try {
      messages = await Message.findAll({
        where: { conversationId: conversation.id },
        include: [{
          model: User,
          as: 'sender',
          attributes: ['id', 'firstName', 'lastName', 'email', 'profilePicture'],
          required: false
        }],
       order: [['created_at', 'ASC']]
      });
    } catch (messageError) {
      console.error('Error fetching messages:', messageError);
      // Continue with empty messages array
    }

    // Ensure conversation has an id field
    const conversationData = conversation.toJSON ? conversation.toJSON() : conversation;
    
    res.status(200).json({
      success: true,
      data: {
        conversation: {
          id: conversationData.id || conversationData.conversationId,
          ...conversationData,
          otherParticipant: otherParticipant || null,
          product: {
            id: productId,
            title: product.title || 'Unknown Product'
          }
        },
        messages: messages.map(msg => msg.toJSON ? msg.toJSON() : msg)
      }
    });

  } catch (error) {
    console.error('❌ Get conversation by product error:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message || 'Unknown error occurred',
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};
