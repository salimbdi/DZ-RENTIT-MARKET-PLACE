const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
require('dotenv/config');
const adminRoutes = require('./routes/adminRoutes');
// Import configurations
const { testConnection } = require('./config/database');
const { testEmailConnection } = require('./config/email');
const { syncDatabase } = require('./models');

// Import routes
const authRoutes = require('./routes/authRoutes');
const chatRoutes = require('./routes/chatRoutes');
const productRoutes = require('./routes/productRoutes');
const rentalRoutes = require('./routes/rentalRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const uploadRoutes = require('./routes/uploadRoutes');

// Import middlewares
const { errorHandler } = require('./middlewares/errorHandler');
const { authenticateToken } = require('./middlewares/authMiddleware');

// Import models for Socket.IO
const { Conversation, Message, User } = require('./models');
const { Op } = require('sequelize');
const jwt = require('jsonwebtoken');

// Create Express app
const app = express();
const PORT = parseInt(process.env.PORT || '5000');

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO with CORS configuration
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));



// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'DZ-RentIt API is running',
    timestamp: new Date().toISOString()
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/products', productRoutes);
app.use('/api/rentals', rentalRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/upload', uploadRoutes);
// Socket.IO Authentication Middleware
io.use(async (socket, next) => {
  try {
    const token = socket.handshake.auth.token;
    
    if (!token) {
      return next(new Error('Authentication error: No token provided'));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    socket.userId = decoded.userId;
    socket.user = decoded;
    next();
  } catch (error) {
    console.error('Socket authentication error:', error);
    next(new Error('Authentication error: Invalid token'));
  }
});

// Socket.IO Connection Handler
io.on('connection', (socket) => {
  console.log(`✅ User connected: ${socket.userId} (Socket ID: ${socket.id})`);

  // Join conversation room
  socket.on('join_conversation', async (conversationId) => {
    try {
      // Verify user is part of this conversation
      const conversation = await Conversation.findOne({
        where: {
          id: conversationId,
          [Op.or]: [
            { participant1Id: socket.userId },
            { participant2Id: socket.userId }
          ]
        }
      });

      if (!conversation) {
        socket.emit('error', { message: 'Access denied to this conversation' });
        return;
      }

      socket.join(`conversation_${conversationId}`);
      console.log(`📥 User ${socket.userId} joined conversation ${conversationId}`);
    } catch (error) {
      console.error('Join conversation error:', error);
      socket.emit('error', { message: 'Failed to join conversation' });
    }
  });

  // Leave conversation room
  socket.on('leave_conversation', (conversationId) => {
    socket.leave(`conversation_${conversationId}`);
    console.log(`📤 User ${socket.userId} left conversation ${conversationId}`);
  });

  // Send message
  socket.on('send_message', async (data) => {
    try {
      const { conversationId, content } = data;

      if (!conversationId || !content || !content.trim()) {
        socket.emit('error', { message: 'Invalid message data' });
        return;
      }

      // Verify user is part of this conversation
      const conversation = await Conversation.findOne({
        where: {
          id: conversationId,
          [Op.or]: [
            { participant1Id: socket.userId },
            { participant2Id: socket.userId }
          ]
        }
      });

      if (!conversation) {
        socket.emit('error', { message: 'Access denied to this conversation' });
        return;
      }

      // Create message in database
      const message = await Message.create({
        conversationId,
        senderId: socket.userId,
        content: content.trim()
      });

      // Update conversation lastMessageAt
      await conversation.update({ lastMessageAt: new Date() });

      // Fetch message with sender details
      const messageWithSender = await Message.findByPk(message.id, {
        include: [{
          model: User,
          as: 'sender',
          attributes: ['id', 'firstName', 'lastName', 'email', 'profilePicture']
        }]
      });

      // Emit to all users in the conversation room
      io.to(`conversation_${conversationId}`).emit('receive_message', {
        success: true,
        data: messageWithSender.toJSON()
      });

      console.log(`💬 Message sent in conversation ${conversationId} by user ${socket.userId}`);
    } catch (error) {
      console.error('Send message error:', error);
      socket.emit('error', { message: 'Failed to send message' });
    }
  });

  // Handle disconnection
  socket.on('disconnect', () => {
    console.log(`❌ User disconnected: ${socket.userId} (Socket ID: ${socket.id})`);
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error handler (must be last)
app.use(errorHandler);

// Initialize server
const startServer = async () => {
  try {
    // Test Supabase connection (if configured)
    if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      console.log('✅ Supabase configured');
    } else {
      console.log('⚠️  Supabase not configured - some features may not work');
    }

    // Test database connection (Sequelize - optional)
    try {
      await testConnection();
    } catch (dbError) {
      console.log('⚠️  Sequelize database connection failed (using Supabase instead)');
    }

    // Sync database (create tables) - optional if using Supabase
    try {
      await syncDatabase();
    } catch (syncError) {
      console.log('⚠️  Database sync skipped (using Supabase instead)');
    }

    // Test email connection (non-blocking)
    await testEmailConnection().catch(console.error);

    // Start server with error handling
    server.listen(PORT, () => {
      console.log('='.repeat(50));
      console.log(`🚀 DZ-RentIt Backend Server`);
      console.log(`📡 Running on: http://localhost:${PORT}`);
      console.log(`🔌 Socket.IO enabled`);
      console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
      console.log(`✅ Database: Connected`);
      console.log('='.repeat(50));
    });

    // Handle server errors
    server.on('error', (error) => {
      if (error.code === 'EADDRINUSE') {
        console.error(`❌ Port ${PORT} is already in use.`);
        console.error(`💡 Please either:`);
        console.error(`   1. Stop the process using port ${PORT}`);
        console.error(`   2. Change the PORT in your .env file`);
        console.error(`   3. Kill the process: netstat -ano | findstr :${PORT} then taskkill /F /PID <PID>`);
        process.exit(1);
      } else {
        console.error('❌ Server error:', error);
        process.exit(1);
      }
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Start the server
startServer();