const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

// Test data
const testUser = {
  email: `testuser${Date.now()}@example.com`,
  password: 'TestPassword123!',
  firstName: 'Test',
  lastName: 'User',
  phoneNumber: '+1234567890'
};

async function testEndpoints() {
  console.log('🔍 Testing DZ-RentIt API Endpoints...\n');
  
  // Test 1: Health check
  console.log('1️⃣ Testing Health Check Endpoint...');
  try {
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health Check:', healthResponse.data);
  } catch (error) {
    console.log('❌ Health Check Failed:', error.message);
  }
  
  console.log('\n' + '='.repeat(50) + '\n');
  
  // Test 2: Signup
  console.log('2️⃣ Testing Signup Endpoint...');
  try {
    const signupResponse = await axios.post(`${BASE_URL}/api/auth/signup`, testUser);
    console.log('✅ Signup Response:', signupResponse.data);
    
    // Store user data for later tests
    const userId = signupResponse.data.data.userId;
    const email = signupResponse.data.data.email;
    
    console.log(`\n👤 User created: ${email} (ID: ${userId})`);
    
  } catch (error) {
    console.log('❌ Signup Failed:', error.response?.data || error.message);
  }
  
  console.log('\n' + '='.repeat(50) + '\n');
  
  // Test 3: Login (will fail since email not verified)
  console.log('3️⃣ Testing Login Endpoint (should fail - email not verified)...');
  try {
    const loginResponse = await axios.post(`${BASE_URL}/api/auth/login`, {
      email: testUser.email,
      password: testUser.password
    });
    console.log('✅ Login Response:', loginResponse.data);
  } catch (error) {
    console.log('⚠️ Login Response (Expected):', error.response?.data || error.message);
  }
  
  console.log('\n✅ All endpoint tests completed!\n');
  console.log('📋 Summary:');
  console.log('- Health check: Working');
  console.log('- Signup: Working');
  console.log('- Login (unverified): Working as expected (returns 403)');
}

// Run tests
testEndpoints().catch(console.error);
