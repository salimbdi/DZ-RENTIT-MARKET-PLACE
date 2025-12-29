const { transporter } = require('../config/email');
require('dotenv/config');

/**
 * Send verification email
 * @param {string} email - User's email address
 * @param {string} code - Verification code
 * @param {string} userName - User's first name
 */
const sendVerificationEmail = async (email, code, userName) => {
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: 'Verify Your Email - DZ-RentIt',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px; }
          .container { max-width: 600px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
          .header { text-align: center; color: #4CAF50; }
          .code-box { background-color: #f0f0f0; padding: 20px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 8px; margin: 20px 0; border-radius: 5px; color: #333; }
          .footer { text-align: center; color: #777; font-size: 12px; margin-top: 30px; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1 class="header">🏠 DZ-RentIt</h1>
          <h2>Welcome, ${userName}!</h2>
          <p>Thank you for signing up! Please verify your email address by entering the code below:</p>
          <div class="code-box">${code}</div>
          <p>This code will expire in <strong>${process.env.VERIFICATION_CODE_EXPIRY || '10'} minutes</strong>.</p>
          <p>If you didn't create an account, please ignore this email.</p>
          <div class="footer">
            <p>© 2024 DZ-RentIt. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Verification email sent to ${email}`);
  } catch (error) {
    console.error('❌ Error sending email:', error);
    throw new Error('Failed to send verification email');
  }
};

/**
 * Send welcome email after successful verification
 * @param {string} email - User's email address
 * @param {string} userName - User's first name
 */
const sendWelcomeEmail = async (email, userName) => {
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: 'Welcome to DZ-RentIt! 🎉',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px; }
          .container { max-width: 600px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
          .header { text-align: center; color: #4CAF50; }
          .button { display: inline-block; background-color: #4CAF50; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          .footer { text-align: center; color: #777; font-size: 12px; margin-top: 30px; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1 class="header">🎉 Welcome to DZ-RentIt!</h1>
          <h2>Hi ${userName},</h2>
          <p>Your email has been successfully verified! You're now ready to:</p>
          <ul>
            <li>📦 List your items for rent</li>
            <li>🔍 Browse available items nearby</li>
            <li>💰 Start earning from your unused items</li>
            <li>🤝 Connect with your community</li>
          </ul>
          <p style="text-align: center;">
            <a href="${process.env.FRONTEND_URL || ''}" class="button">Start Exploring</a>
          </p>
          <div class="footer">
            <p>© 2024 DZ-RentIt. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Welcome email sent to ${email}`);
  } catch (error) {
    console.error('❌ Error sending welcome email:', error);
    // Don't throw error here, welcome email is not critical
  }
};

module.exports = { sendVerificationEmail, sendWelcomeEmail };
