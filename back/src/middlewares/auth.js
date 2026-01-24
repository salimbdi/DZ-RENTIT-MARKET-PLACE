const jwt = require('jsonwebtoken');
require('dotenv/config');

let User; // Define later to avoid circular dependency

/**
 * Load User model to avoid circular dependency
 */
const loadUserModel = () => {
  if (!User) {
    User = require('../models').User;
  }
};

/**
 * Middleware to authenticate JWT token
 */
exports.authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access token required'
    });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({
        success: false,
        message: 'Invalid or expired token'
      });
    }

    req.userId = user.userId;
    req.email = user.email;
    next();
  });
};

/**
 * Middleware to check if user is admin
 */
exports.isAdmin = async (req, res, next) => {
  loadUserModel(); // Load the model when needed

  // First, verify the user is authenticated using the normal token
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access token required'
    });
  }

  jwt.verify(token, process.env.JWT_SECRET, async (err, user) => {
    if (err) {
      return res.status(403).json({
        success: false,
        message: 'Invalid or expired token'
      });
    }

    // Get user from database to check role
    try {
      const dbUser = await User.findByPk(user.userId, {
        attributes: ['id', 'role']
      });

      if (!dbUser || dbUser.role !== 'admin') {
        return res.status(403).json({
          success: false,
          message: 'Admin access required'
        });
      }

      req.userId = user.userId;
      req.email = user.email;
      req.userRole = dbUser.role;
      next();
    } catch (error) {
      console.error('Admin middleware error:', error);
      return res.status(500).json({
        success: false,
        message: 'Server error during admin authentication'
      });
    }
  });
};