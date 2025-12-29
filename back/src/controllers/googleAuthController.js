const { OAuth2Client } = require('google-auth-library');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
require('dotenv/config');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

/**
 * Verify Google token and create/login user
 */
exports.googleAuth = async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({
        success: false,
        message: 'Google token is required'
      });
    }

    // Verify the Google token
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID
    });

    const payload = ticket.getPayload();
    const { sub: googleId, email, given_name: firstName, family_name: lastName, picture: profilePicture } = payload;

    // Check if user exists by Google ID
    let user = await User.findOne({ where: { googleId } });

    // If not found by Google ID, check by email
    if (!user) {
      user = await User.findOne({ where: { email } });
      
      if (user) {
        // Link Google account to existing user
        user.googleId = googleId;
        if (!user.profilePicture && profilePicture) {
          user.profilePicture = profilePicture;
        }
        await user.save();
      }
    }

    // Create new user if doesn't exist
    if (!user) {
      // Generate a random password (won't be used for Google users)
      const randomPassword = require('crypto').randomBytes(32).toString('hex');
      
      user = await User.create({
        email,
        password: randomPassword, // Google users won't use password
        firstName: firstName || 'User',
        lastName: lastName || '',
        googleId,
        profilePicture: profilePicture || null,
        isEmailVerified: true // Google emails are already verified
      });
    }

    // Generate JWT token
    const jwtToken = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.status(200).json({
      success: true,
      message: 'Google authentication successful',
      data: {
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          phoneNumber: user.phoneNumber,
          profilePicture: user.profilePicture,
          isEmailVerified: user.isEmailVerified
        },
        token: jwtToken
      }
    });

  } catch (error) {
    console.error('Google auth error:', error);
    res.status(500).json({
      success: false,
      message: 'Google authentication failed',
      error: error.message
    });
  }
};
