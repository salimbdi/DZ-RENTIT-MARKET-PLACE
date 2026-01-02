const { OAuth2Client } = require('google-auth-library');
const jwt = require('jsonwebtoken');
const { supabase } = require('../config/supabase');
const bcrypt = require('bcrypt');
const crypto = require('crypto');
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

    // Check if user exists by Google ID in Supabase
    let { data: user, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('googleId', googleId)
      .single();

    // If not found by Google ID, check by email
    if (userError || !user) {
      const { data: userByEmail } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .single();
      
      if (userByEmail) {
        // Link Google account to existing user
        const { data: updatedUser, error: updateError } = await supabase
          .from('users')
          .update({
            googleId: googleId,
            profile_picture: userByEmail.profile_picture || profilePicture,
            updated_at: new Date().toISOString()
          })
          .eq('id', userByEmail.id)
          .select()
          .single();
        
        if (updateError) throw updateError;
        user = updatedUser;
      }
    }

    // Create new user if doesn't exist
    if (!user) {
      // Generate a random password (won't be used for Google users)
      const randomPassword = crypto.randomBytes(32).toString('hex');
      const hashedPassword = await bcrypt.hash(randomPassword, 10);
      
      // Generate UUID for user ID
      const userId = crypto.randomUUID();
      
      const { data: newUser, error: createError } = await supabase
        .from('users')
        .insert({
          id: userId,
          email,
          password: hashedPassword,
          first_name: firstName || 'User',
          last_name: lastName || '',
          googleId: googleId,
          profile_picture: profilePicture || null,
          is_email_verified: true, // Google emails are already verified
          role: 'user'
        })
        .select()
        .single();

      if (createError) throw createError;
      user = newUser;
    }

    // Generate JWT token
    const jwtToken = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    const { password: _, ...userWithoutPassword } = user;

    res.status(200).json({
      success: true,
      message: 'Google authentication successful',
      data: {
        user: userWithoutPassword,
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