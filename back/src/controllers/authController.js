const jwt = require('jsonwebtoken');
const { User, VerificationCode } = require('../models');
const { SUPABASE_CLIENT } = require('../config/database');
const { generateVerificationCode } = require('../utils/generateCode');
const { sendVerificationEmail, sendWelcomeEmail } = require('../utils/emailService');
require('dotenv/config');

/**
 * Sign Up - Register new user using Supabase Auth
 */
exports.signup = async (req, res) => {
  try {
    const { email, password, firstName, lastName, phoneNumber } = req.body;

    // Validation
    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: email, password, firstName, lastName'
      });
    }

    // Check if user already exists in our users table
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered'
      });
    }

    // Create user in Supabase Auth first
    const { data: authData, error: authError } = await SUPABASE_CLIENT.auth.admin.createUser({
      email,
      password,
      email_confirm: false, // We'll handle verification ourselves
      user_metadata: {
        firstName,
        lastName,
        phoneNumber
      }
    });

    if (authError) {
      console.error('Supabase auth error:', authError);
      return res.status(400).json({
        success: false,
        message: authError.message || 'Failed to create user account'
      });
    }

    // Create user in our public users table with the Supabase auth user ID
    const user = await User.create({
      id: authData.user.id, // Use the same ID from Supabase Auth
      email,
      password, // This will be hashed by the model hook
      firstName,
      lastName,
      phoneNumber
    });

    // Generate verification code
    const code = generateVerificationCode(6);
    const expiryMinutes = parseInt(process.env.VERIFICATION_CODE_EXPIRY || '10');
    const expiresAt = new Date(Date.now() + expiryMinutes * 60 * 1000);

    // Save verification code
    await VerificationCode.create({
      userId: user.id,
      code,
      expiresAt
    });

    // Send verification email
    try {
      await sendVerificationEmail(email, code, firstName);
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      // Continue even if email fails - user can request new code
    }

    res.status(201).json({
      success: true,
      message: 'User registered successfully. Please check your email for verification code.',
      data: {
        userId: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName
      }
    });

  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during signup',
      error: error.message
    });
  }
};

/**
 * Verify Email - Verify user's email with code
 */
exports.verifyEmail = async (req, res) => {
  try {
    const { email, code } = req.body;

    if (!email || !code) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and verification code'
      });
    }

    // Find user
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if already verified
    if (user.isEmailVerified) {
      return res.status(400).json({
        success: false,
        message: 'Email already verified'
      });
    }

    // Find verification code
    const verificationCode = await VerificationCode.findOne({
      where: {
        userId: user.id,
        code,
        isUsed: false
      },
      order: [['createdAt', 'DESC']]
    });

    if (!verificationCode) {
      return res.status(400).json({
        success: false,
        message: 'Invalid verification code'
      });
    }

    // Check if code expired
    if (new Date() > verificationCode.expiresAt) {
      return res.status(400).json({
        success: false,
        message: 'Verification code has expired. Please request a new one.'
      });
    }

    // Mark code as used
    verificationCode.isUsed = true;
    await verificationCode.save();

    // Verify user
    user.isEmailVerified = true;
    await user.save();

    // Send welcome email
    try {
      await sendWelcomeEmail(email, user.firstName);
    } catch (emailError) {
      console.error('Welcome email failed:', emailError);
      // Don't fail the request if welcome email fails
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.status(200).json({
      success: true,
      message: 'Email verified successfully',
      data: {
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          isEmailVerified: user.isEmailVerified
        },
        token
      }
    });

  } catch (error) {
    console.error('Verify email error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during verification',
      error: error.message
    });
  }
};

/**
 * Resend Verification Code
 */
exports.resendVerificationCode = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email address'
      });
    }

    // Find user
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if already verified
    if (user.isEmailVerified) {
      return res.status(400).json({
        success: false,
        message: 'Email already verified'
      });
    }

    // Generate new code
    const code = generateVerificationCode(6);
    const expiryMinutes = parseInt(process.env.VERIFICATION_CODE_EXPIRY || '10');
    const expiresAt = new Date(Date.now() + expiryMinutes * 60 * 1000);

    // Save new verification code
    await VerificationCode.create({
      userId: user.id,
      code,
      expiresAt
    });

    // Send email
    await sendVerificationEmail(email, code, user.firstName);

    res.status(200).json({
      success: true,
      message: 'Verification code sent successfully'
    });

  } catch (error) {
    console.error('Resend code error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while resending code',
      error: error.message
    });
  }
};

/**
 * Login - Authenticate user
 */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    // Find user
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check if email verified
    if (!user.isEmailVerified) {
      return res.status(403).json({
        success: false,
        message: 'Please verify your email before logging in',
        requiresVerification: true
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          phoneNumber: user.phoneNumber,
          profilePicture: user.profilePicture,
          isEmailVerified: user.isEmailVerified,
          role: user.role
        },
        token
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login',
      error: error.message
    });
  }
};

/**
 * Get Current User Profile
 */
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.userId, {
      attributes: { exclude: ['password'] }
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      data: { user }
    });

  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

/**
 * Update User Profile
 */
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const { firstName, lastName, phoneNumber, profilePicture } = req.body;

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    await user.update({
      firstName: firstName || user.firstName,
      lastName: lastName || user.lastName,
      phoneNumber: phoneNumber || user.phoneNumber,
      profilePicture: profilePicture || user.profilePicture
    });

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: { user }
    });

  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during profile update',
      error: error.message
    });
  }
};

/**
 * Update User Profile Picture
 */
exports.updateProfilePicture = async (req, res) => {
  try {
    const userId = req.userId;

    // Check if a file was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No profile picture uploaded'
      });
    }

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Update user's profile picture with the file path
    const filePath = `/uploads/${req.file.filename}`;
    await user.update({
      profilePicture: filePath
    });

    res.status(200).json({
      success: true,
      message: 'Profile picture updated successfully',
      data: { user: { ...user.toJSON(), profilePicture: filePath } }
    });

  } catch (error) {
    console.error('Update profile picture error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during profile picture update',
      error: error.message
    });
  }
};

/**
 * Get user by ID (public profile)
 */
exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id, {
      attributes: ['id', 'firstName', 'lastName', 'profilePicture', 'averageRating', 'totalRatings', 'createdAt', 'role', 'isEmailVerified']
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      data: { user }
    });

  } catch (error) {
    console.error('Get user by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while getting user',
      error: error.message
    });
  }
};

/**
 * Check Role - Get current user's role
 */
exports.checkRole = async (req, res) => {
  try {
    // The user object is attached to the request in the auth middleware
    const user = req.user;

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        role: user.role
      }
    });

  } catch (error) {
    console.error('Check role error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while checking role',
      error: error.message
    });
  }
};