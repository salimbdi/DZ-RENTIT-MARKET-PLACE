/**
 * Simple test script to test the signup functionality
 * This script will make a request to the signup endpoint
 */

const axios = require('axios');

// Test user data
const testUserData = {
  email: 'testuser@example.com',
  password: 'testpassword123',
  firstName: 'Test',
  lastName: 'User',
  phoneNumber: '+1234567890'
};

// API endpoint - adjust the port if your server runs on a different port
const API_BASE_URL = 'http://localhost:5000';

async function testSignup() {
  console.log('🧪 Starting signup test...\n');
  
  try {
    console.log('📝 Sending signup request with data:');
    console.log('- Email:', testUserData.email);
    console.log('- First Name:', testUserData.firstName);
    console.log('- Last Name:', testUserData.lastName);
    console.log('- Phone Number:', testUserData.phoneNumber);
    console.log('');

    const response = await axios.post(`${API_BASE_URL}/api/auth/signup`, testUserData);

    console.log('✅ Signup successful!');
    console.log('Response Status:', response.status);
    console.log('Response Data:', JSON.stringify(response.data, null, 2));

    if (response.data.success) {
      console.log('\n🎉 User registered successfully!');
      console.log('User ID:', response.data.data.userId);
      console.log('Email:', response.data.data.email);
      
      // Check if verification email was sent
      if (response.data.message.includes('Please check your email')) {
        console.log('\n📧 Verification email should have been sent');
      }
    }

  } catch (error) {
    if (error.response) {
      // Server responded with error status
      console.log('❌ Signup failed!');
      console.log('Error Status:', error.response.status);
      console.log('Error Data:', JSON.stringify(error.response.data, null, 2));
    } else if (error.request) {
      // Request was made but no response received
      console.log('❌ No response from server!');
      console.log('Please make sure your backend server is running on', API_BASE_URL);
    } else {
      // Something else happened
      console.log('❌ Error occurred:', error.message);
    }
  }
}

async function testMultipleSignups() {
  console.log('🧪 Testing duplicate signup (should fail)...');
  
  try {
    const response = await axios.post(`${API_BASE_URL}/api/auth/signup`, testUserData);
    
    if (response.data.success === false && response.data.message.includes('already registered')) {
      console.log('✅ Correctly prevented duplicate signup');
    } else {
      console.log('⚠️  Duplicate signup was not prevented as expected');
    }
  } catch (error) {
    if (error.response && error.response.data.message.includes('already registered')) {
      console.log('✅ Correctly prevented duplicate signup');
    } else {
      console.log('❌ Unexpected error on duplicate signup test:', error.message);
    }
  }
}

// Run the tests
async function runTests() {
  // First test: normal signup
  await testSignup();
  
  console.log('\n' + '='.repeat(50) + '\n');
  
  // Second test: try to signup again with same email (should fail)
  await testMultipleSignups();
  
  console.log('\n🏁 Test completed!');
}

// Make sure axios is available
try {
  runTests();
} catch (error) {
  console.log('Please install axios first by running:');
  console.log('npm install axios');
}
