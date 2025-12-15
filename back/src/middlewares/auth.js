const jwt = require('jsonwebtoken');
require('dotenv/config');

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
exports.isAdmin = (req, res, next) => {
  // For now, we'll just check if the token exists and allow all authenticated users
  // In a real system, you'd check the user's role
  next();
};