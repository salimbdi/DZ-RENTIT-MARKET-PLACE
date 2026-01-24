const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();

const {
  signup,
  verifyEmail,
  resendVerificationCode,
  login,
  getProfile,
  getUserById,
  updateProfile,
  updateProfilePicture,
  checkRole
} = require('../controllers/authController');

const { authenticateToken } = require('../middlewares/authMiddleware');

// Configure multer for profile picture uploads
const profilePicStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Create uploads directory if it doesn't exist
    const uploadDir = './uploads';
    const fs = require('fs');
    if (!fs.existsSync(uploadDir)){
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Generate unique filename with user ID to prevent conflicts
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'profile-' + req.userId + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage: profilePicStorage });

/**
 * @route   POST /api/auth/signup
 * @desc    Register a new user
 * @access  Public
 */
router.post('/signup', signup);

/**
 * @route   POST /api/auth/register (compatibility route)
 * @desc    Register a new user (frontend compatibility)
 * @access  Public
 */
router.post('/register', signup);

/**
 * @route   POST /api/auth/verify-email
 * @desc    Verify user's email with code
 * @access  Public
 */
router.post('/verify-email', verifyEmail);

/**
 * @route   POST /api/auth/resend-code
 * @desc    Resend verification code
 * @access  Public
 */
router.post('/resend-code', resendVerificationCode);

/**
 * @route   POST /api/auth/login
 * @desc    Login user
 * @access  Public
 */
router.post('/login', login);

/**
 * @route   GET /api/auth/profile
 * @desc    Get current user profile
 * @access  Private (requires authentication)
 */
router.get('/profile', authenticateToken, getProfile);

/**
 * @route   GET /api/auth/me (compatibility route)
 * @desc    Get current user profile (frontend compatibility)
 * @access  Private (requires authentication)
 */
router.get('/me', authenticateToken, getProfile);

/**
 * @route   PUT /auth/update-profile (compatibility route)
 * @desc    Update current user profile (frontend compatibility)
 * @access  Private (requires authentication)
 */
router.put('/update-profile', authenticateToken, updateProfile);

/**
 * @route   PUT /auth/update-profile-picture
 * @desc    Update current user profile picture
 * @access  Private (requires authentication)
 */
router.put('/update-profile-picture', authenticateToken, upload.single('profilePicture'), updateProfilePicture);

/**
 * @route   GET /api/auth/role
 * @desc    Check current user's role
 * @access  Private
 */
router.get('/role', authenticateToken, checkRole);

/**
 * @route   GET /api/auth/users/:id
 * @desc    Get user by ID (public profile)
 * @access  Public (anyone can view public profile info)
 */
router.get('/users/:id', getUserById);

module.exports = router;