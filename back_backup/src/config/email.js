const nodemailer = require('nodemailer');
require('dotenv/config');

// Create email transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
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
  }
};

module.exports = { transporter, testEmailConnection };