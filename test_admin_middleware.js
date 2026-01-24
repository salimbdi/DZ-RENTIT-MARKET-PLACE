#!/usr/bin/env node

/**
 * Script to test admin middleware with provided credentials
 */

const axios = require('axios');

async function testAdminAccess() {
  const API_BASE_URL = 'http://localhost:5000/api';
  
  // Provided admin credentials
  const adminCredentials = {
    email: 'laghrourmohamed0961@gmail.com',
    password: 'password123'
  };

  try {
    console.log('Testing admin authentication and middleware...\n');
    
    // Step 1: Attempt to login with provided credentials
    console.log('Step 1: Attempting login with provided credentials...');
    console.log(`Email: ${adminCredentials.email}`);
    console.log(`Password: ${adminCredentials.password}\n`);
    
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, adminCredentials);
    
    if (loginResponse.data.success) {
      console.log('✓ Login successful!');
      console.log(`User ID: ${loginResponse.data.data.user.id}`);
      console.log(`User Role: ${loginResponse.data.data.user.role}`);
      console.log(`Token received: ${loginResponse.data.data.token.substring(0, 20)}...`);
      
      const token = loginResponse.data.data.token;
      
      // Step 2: Test admin middleware by accessing an admin-only endpoint
      console.log('\nStep 2: Testing access to admin-only endpoint (/admin/stats)...');
      
      const adminResponse = await axios.get(`${API_BASE_URL}/admin/stats`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (adminResponse.data.success) {
        console.log('✓ Successfully accessed admin endpoint!');
        console.log('Admin dashboard data received:', JSON.stringify(adminResponse.data.data, null, 2));
      } else {
        console.log('✗ Failed to access admin endpoint');
        console.log('Response:', adminResponse.data);
      }
    } else {
      console.log('✗ Login failed');
      console.log('Response:', loginResponse.data);
    }
  } catch (error) {
    if (error.response) {
      if (error.response.status === 401) {
        console.log('✗ Login failed - Unauthorized (invalid credentials)');
        console.log('Response:', error.response.data);
      } else if (error.response.status === 403) {
        if (error.response.data.message && error.response.data.message.includes('Admin access required')) {
          console.log('✗ Access denied - User does not have admin privileges');
          console.log('Response:', error.response.data);
        } else {
          console.log('✗ Access forbidden - Invalid token');
          console.log('Response:', error.response.data);
        }
      } else {
        console.log(`✗ Request failed with status ${error.response.status}`);
        console.log('Response:', error.response.data);
      }
    } else if (error.code === 'ECONNREFUSED') {
      console.log('✗ Cannot connect to server. Please make sure the backend server is running on http://localhost:5000');
    } else {
      console.log('✗ Unexpected error:', error.message);
    }
  }
  
  console.log('\nTesting non-admin user access (as comparison)...');
  
  // Test with a regular user account
  const regularUserCredentials = {
    email: 'user@example.com',  // Placeholder for a regular user
    password: 'userpassword'    // Placeholder for a regular user
  };
  
  try {
    console.log('\nAttempting to login as regular user...');
    // Note: This is just for demonstration - you'd need actual regular user credentials
    
    // Attempt to access admin endpoint without token (should fail)
    console.log('\nTesting access to admin endpoint without authentication...');
    
    try {
      await axios.get(`${API_BASE_URL}/admin/stats`);
      console.log('✗ Unexpectedly succeeded in accessing admin endpoint without authentication!');
    } catch (error) {
      if (error.response && error.response.status === 401) {
        console.log('✓ Correctly denied access without authentication');
      } else {
        console.log('? Unexpected response when accessing without auth:', error.response?.data);
      }
    }
  } catch (error) {
    console.log('Regular user test:', error.message);
  }
}

// Also create a direct cURL command example for the user
function showCurlExamples() {
  console.log('\n' + '='.repeat(60));
  console.log('Example cURL commands to test admin middleware:');
  console.log('='.repeat(60));
  
  console.log('\n1. Login to get token:');
  console.log(`curl -X POST http://localhost:5000/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{"email": "laghrourmohamed0961@gmail.com", "password": "password123"}'`);

  console.log('\n2. Access admin endpoint with token (if login succeeds):');
  console.log(`curl -X GET http://localhost:5000/api/admin/stats \\
  -H "Authorization: Bearer YOUR_TOKEN_HERE"`);

  console.log('\n3. Try admin endpoint without token (should fail):');
  console.log(`curl -X GET http://localhost:5000/api/admin/stats`);

  console.log('\n4. Try admin endpoint with invalid token (should fail):');
  console.log(`curl -X GET http://localhost:5000/api/admin/stats \\
  -H "Authorization: Bearer INVALID_TOKEN"`);
}

// Run the tests
console.log('Admin Middleware Test Suite');
console.log('=========================');
testAdminAccess();
showCurlExamples();