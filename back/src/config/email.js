const nodemailer = require('nodemailer');
require('dotenv/config');

// Determine if we should use secure connection based on port
const emailPort = parseInt(process.env.EMAIL_PORT || '465');
const useSecure = emailPort === 465; // Port 465 requires SSL/TLS

// Create email transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: emailPort,
  secure: useSecure, // true for 465 (SSL), false for 587 (TLS)
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  },
  // Additional options for better connection handling
  tls: {
    rejectUnauthorized: false // For development, set to true in production
  }
});

/**
 * Test email connection
 */
const testEmailConnection = async () => {
  try {
    await transporter.verify();
    console.log('✅ Email service is ready to send messages.');
  } catch (error) {
    console.error('❌ Email service error:', error.message);
    console.log('⚠️  Email features will not work until configured properly.');
    console.log('💡 Check your .env file has: EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASSWORD');
  }
};

module.exports = { transporter, testEmailConnection };
