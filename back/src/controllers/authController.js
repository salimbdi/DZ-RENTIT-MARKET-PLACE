const jwt = require('jsonwebtoken');
const { supabase } = require('../config/supabase');
const bcrypt = require('bcrypt');
const crypto = require('crypto');
const { generateVerificationCode } = require('../utils/generateCode');
const { sendVerificationEmail, sendWelcomeEmail } = require('../utils/emailService');
require('dotenv/config');


exports.signup = async (req, res) => {
  try {
    const { email, password, firstName, lastName, phoneNumber } = req.body;

    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .single();

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email already in use'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate UUID for user ID
    const userId = crypto.randomUUID();

    const { data: user, error } = await supabase
      .from('users')
      .insert({
        id: userId,
        email,
        password: hashedPassword,
        first_name: firstName,
        last_name: lastName,
        phone_number: phoneNumber,
        role: 'user',
        is_email_verified: false
      })
      .select()
      .single();

    if (error) throw error;

    // Generate verification code
    const code = generateVerificationCode(6);
    const expiryMinutes = parseInt(process.env.VERIFICATION_CODE_EXPIRY || '10');
    const expiresAt = new Date(Date.now() + expiryMinutes * 60 * 1000);

    // Save verification code in Supabase
    const { error: codeError } = await supabase
      .from('verification_codes')
      .insert({
        userId: user.id,
        code,
        expiresAt: expiresAt.toISOString(),
        isUsed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });

    if (codeError) {
      console.error('Failed to save verification code:', codeError);
      // Don't fail signup if code save fails, but log it
    }

    // Send verification email
    try {
      await sendVerificationEmail(email, code, firstName);
    } catch (emailError) {
      console.error('Failed to send verification email:', emailError);
      // Don't fail signup if email fails
    }

    res.status(201).json({
      success: true,
      message: 'Registration successful. Please verify your email',
      data: { userId: user.id }
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({
      success: false,
      message: 'Registration failed',
      error: error.message
    });
  }
};

exports.verifyEmail = async (req, res) => {
  try {
    const { email, code } = req.body;

    if (!email || !code) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and verification code'
      });
    }

    // Find user in Supabase
    const { data: user, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (userError || !user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if already verified
    if (user.is_email_verified) {
      return res.status(400).json({
        success: false,
        message: 'Email already verified'
      });
    }

    // Find verification code in Supabase
    const { data: verificationCode, error: codeError } = await supabase
      .from('verification_codes')
      .select('*')
      .eq('userId', user.id)
      .eq('code', code)
      .eq('isUsed', false)
      .order('createdAt', { ascending: false })
      .limit(1)
      .single();

    if (codeError || !verificationCode) {
      return res.status(400).json({
        success: false,
        message: 'Invalid verification code'
      });
    }

    // Check if code expired
    if (new Date() > new Date(verificationCode.expiresAt)) {
      return res.status(400).json({
        success: false,
        message: 'Verification code has expired. Please request a new one.'
      });
    }

    // Mark code as used
    await supabase
      .from('verification_codes')
      .update({ isUsed: true, updatedAt: new Date().toISOString() })
      .eq('id', verificationCode.id);

    // Verify user
    const { data: updatedUser, error: updateError } = await supabase
      .from('users')
      .update({ 
        is_email_verified: true,
        updated_at: new Date().toISOString()
      })
      .eq('id', user.id)
      .select()
      .single();

    if (updateError) throw updateError;

    // Send welcome email
    try {
      await sendWelcomeEmail(email, user.first_name);
    } catch (emailError) {
      console.error('Welcome email failed:', emailError);
      // Don't fail the request if welcome email fails
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: updatedUser.id, email: updatedUser.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    const { password: _, ...userWithoutPassword } = updatedUser;

    res.status(200).json({
      success: true,
      message: 'Email verified successfully',
      data: {
        user: userWithoutPassword,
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

    // Find user in Supabase
    const { data: user, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (userError || !user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if already verified
    if (user.is_email_verified) {
      return res.status(400).json({
        success: false,
        message: 'Email already verified'
      });
    }

    // Generate new code
    const code = generateVerificationCode(6);
    const expiryMinutes = parseInt(process.env.VERIFICATION_CODE_EXPIRY || '10');
    const expiresAt = new Date(Date.now() + expiryMinutes * 60 * 1000);

    // Save new verification code in Supabase
    const { error: codeError } = await supabase
      .from('verification_codes')
      .insert({
        userId: user.id,
        code,
        expiresAt: expiresAt.toISOString(),
        isUsed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });

    if (codeError) throw codeError;

    // Send email
    await sendVerificationEmail(email, code, user.first_name);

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

    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (error || !user) {
      return res.status(401).json({
        success: false,
        message: 'Email or password is incorrect'
      });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        message: 'Email or password is incorrect'
      });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

  
    const { password: _, ...userWithoutPassword } = user;

    res.status(200).json({
      success: true,
      data: {
        token,
        user: userWithoutPassword
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Login failed',
      error: error.message
    });
  }
};

/**
 * Get Current User Profile
 */
exports.getProfile = async(req , res) =>{
  try{
    const userId = req.userId;
    const {data:user , error} = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();
    if(error || !user){
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    const { password: _, ...userWithoutPassword } = user;
    res.status(200).json({
      success: true,
      data: {
        user: userWithoutPassword
      }
    });
  }
  catch(error){
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
}