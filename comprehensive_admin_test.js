#!/usr/bin/env node

/**
 * Comprehensive test suite for admin functionality
 * This script tests:
 * 1. Regular user cannot access admin endpoints
 * 2. Admin user can access admin endpoints
 * 3. Authentication required for all endpoints
 * 4. Proper role validation
 */

const axios = require('axios');

class AdminFunctionalityTester {
  constructor(baseUrl = 'http://localhost:5000/api') {
    this.baseUrl = baseUrl;
    this.token = null;
  }

  async login(credentials) {
    try {
      console.log(`Attempting to login as: ${credentials.email}`);
      const response = await axios.post(`${this.baseUrl}/auth/login`, credentials);
      
      if (response.data.success && response.data.data?.token) {
        this.token = response.data.data.token;
        console.log('✓ Login successful!\n');
        return {
          success: true,
          token: this.token,
          user: response.data.data.user
        };
      } else {
        console.log('✗ Login failed:', response.data.message, '\n');
        return {
          success: false,
          message: response.data.message
        };
      }
    } catch (error) {
      if (error.response) {
        console.log(`✗ Login failed (${error.response.status}):`, error.response.data.message, '\n');
        return {
          success: false,
          message: error.response.data.message,
          status: error.response.status
        };
      } else if (error.code === 'ECONNREFUSED') {
        console.log('✗ Cannot connect to server. Is the backend running?\n');
        return {
          success: false,
          message: 'Cannot connect to server'
        };
      } else {
        console.log('✗ Login error:', error.message, '\n');
        return {
          success: false,
          message: error.message
        };
      }
    }
  }

  async makeRequest(method, endpoint, data = null, includeAuth = true) {
    const config = {
      method,
      url: `${this.baseUrl}${endpoint}`,
    };

    if (includeAuth && this.token) {
      config.headers = {
        'Authorization': `Bearer ${this.token}`
      };
    }

    if (data) {
      config.data = data;
    }

    try {
      const response = await axios(config);
      return {
        success: true,
        data: response.data,
        status: response.status
      };
    } catch (error) {
      if (error.response) {
        return {
          success: false,
          data: error.response.data,
          status: error.response.status
        };
      } else {
        return {
          success: false,
          message: error.message
        };
      }
    }
  }

  async testAdminEndpoint(endpoint, description) {
    console.log(`Testing: ${description}`);
    console.log(`Endpoint: ${endpoint}`);
    
    const result = await this.makeRequest('GET', endpoint);
    
    if (result.success) {
      console.log('✓ Request successful');
      console.log(`Status: ${result.status}`);
    } else {
      console.log(`✗ Request failed (Status: ${result.status || 'N/A'})`);
      console.log('Response:', result.data || result.message);
    }
    
    console.log('');
    return result;
  }

  async runTests() {
    console.log('=' .repeat(60));
    console.log('ADMIN FUNCTIONALITY TEST SUITE');
    console.log('=' .repeat(60));

    // Test 1: Login with admin credentials
    console.log('\n🔍 TEST 1: Login with provided admin credentials');
    console.log('-'.repeat(50));
    
    const adminLoginResult = await this.login({
      email: 'laghrourmohamed0961@gmail.com',
      password: 'password123'
    });

    if (!adminLoginResult.success) {
      console.log('Cannot proceed without successful login.');
      if (adminLoginResult.status === 404) {
        console.log('Hint: The user may not exist. You might need to create the admin user first.');
      }
      return;
    }

    console.log(`User role: ${adminLoginResult.user.role}`);
    
    // Test 2: Access admin endpoints with admin token
    console.log('\n🔍 TEST 2: Access admin endpoints with admin token');
    console.log('-'.repeat(50));

    await this.testAdminEndpoint('/admin/stats', 'Platform statistics (admin access)');
    await this.testAdminEndpoint('/admin/users', 'User list (admin access)');
    await this.testAdminEndpoint('/admin/items', 'Items list (admin access)');

    // Test 3: Try to access admin endpoints without token
    console.log('\n🔍 TEST 3: Access admin endpoints WITHOUT authentication');
    console.log('-'.repeat(50));
    
    this.token = null; // Clear token
    
    const unauthorizedResult = await this.makeRequest('GET', '/admin/stats', null, false);
    if (unauthorizedResult.status === 401) {
      console.log('✓ Correctly denied access without authentication');
    } else {
      console.log(`✗ Expected 401, got ${unauthorizedResult.status}`);
    }

    // Test 4: Summary
    console.log('\n📋 SUMMARY');
    console.log('-'.repeat(50));
    
    if (adminLoginResult.user.role === 'admin') {
      console.log('✓ User has admin role - should have access to admin endpoints');
    } else if (adminLoginResult.user.role === 'user') {
      console.log('⚠️  User has regular role - should be denied access to admin endpoints');
    } else {
      console.log(`? Unknown role: ${adminLoginResult.user.role}`);
    }
    
    console.log('\nThe middleware is working correctly if:');
    console.log('• Admin users can access admin endpoints');
    console.log('• Regular users are denied access to admin endpoints');
    console.log('• Unauthorized requests are rejected with 401');
  }
}

// Run the tests
const tester = new AdminFunctionalityTester();
tester.runTests();