/**
 * Test script to verify that users are being saved in Supabase after signup
 * This script will register a user and then check Supabase to confirm the user was saved
 */

const axios = require('axios');
const { createClient } = require('@supabase/supabase-js');
require('dotenv/config');

// Initialize Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Test user data
const testUserData = {
  email: `testuser_${Date.now()}@example.com`, // Unique email for each test
  password: 'SecurePassword123!',
  firstName: 'Test',
  lastName: 'User',
  phoneNumber: '+1234567890'
};

// API endpoint
const API_BASE_URL = 'http://localhost:5000';

async function testUserStorageInSupabase() {
  console.log('🧪 Starting Supabase user storage test...\n');
  console.log('📝 Test email will be:', testUserData.email);

  try {
    // Step 1: Check initial user count in Supabase
    console.log('\n📊 Getting initial user count from Supabase...');
    const { data: initialUsers, error: initialError } = await supabase
      .from('users')
      .select('id', { count: 'exact' });

    if (initialError) {
      console.error('❌ Could not get initial user count:', initialError.message);
      console.log('💡 Make sure your Supabase credentials are correct in .env file');
      return;
    }

    const initialCount = initialUsers ? initialUsers.length || 0 : 0;
    console.log(`📊 Initial user count: ${initialCount}`);

    // Step 2: Register user via API
    console.log('\n📝 Sending signup request to API...');
    console.log('- Email:', testUserData.email);
    console.log('- First Name:', testUserData.firstName);
    console.log('- Last Name:', testUserData.lastName);
    console.log('- Phone Number:', testUserData.phoneNumber);
    console.log('');

    const response = await axios.post(`${API_BASE_URL}/api/auth/signup`, testUserData);

    console.log('✅ Signup API request successful!');
    console.log('Response Status:', response.status);
    console.log('Response Data:', JSON.stringify(response.data, null, 2));

    if (response.data.success) {
      console.log('\n🎉 User registered successfully via API!');
      console.log('User ID:', response.data.data.userId);
      console.log('Email:', response.data.data.email);

      // Small delay to ensure data is written to database
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Step 3: Check user count in Supabase after registration
      console.log('\n📊 Checking user count in Supabase after registration...');
      const { data: afterUsers, error: afterError } = await supabase
        .from('users')
        .select('id', { count: 'exact' });

      if (afterError) {
        console.error('❌ Could not get user count after registration:', afterError.message);
        return;
      }

      const afterCount = afterUsers ? afterUsers.length || 0 : 0;
      console.log(`📊 User count after registration: ${afterCount}`);

      if (afterCount === initialCount + 1) {
        console.log('✅ SUCCESS! User was saved in Supabase database!');
        
        // Step 4: Get the specific user from Supabase
        const { data: newUser, error: userError } = await supabase
          .from('users')
          .select('*')
          .eq('email', testUserData.email)
          .single();

        if (!userError && newUser) {
          console.log('\n📋 User details confirmed in Supabase:');
          console.log(`   ID: ${newUser.id}`);
          console.log(`   Email: ${newUser.email}`);
          console.log(`   First Name: ${newUser.firstName}`);
          console.log(`   Last Name: ${newUser.lastName}`);
          console.log(`   Is Email Verified: ${newUser.isEmailVerified}`);
          console.log(`   Created At: ${newUser.createdAt}`);
          console.log(`   Phone Number: ${newUser.phoneNumber || 'Not provided'}`);

          // Also check verification codes
          const { data: codes, error: codesError } = await supabase
            .from('verification_codes')
            .select('*')
            .eq('userId', newUser.id);

          if (!codesError && codes.length > 0) {
            console.log(`\n🔐 Verification codes count in Supabase: ${codes.length}`);
            console.log(`   Code: ${codes[0].code.substring(0, 3)}...`); // Show partial code for security
            console.log(`   Expires: ${codes[0].expiresAt}`);
            console.log(`   Used: ${codes[0].isUsed}`);
          }

          console.log('\n🎉 CONCLUSION: The application is now successfully storing users in Supabase!');
          console.log('✅ All user data is being saved to Supabase PostgreSQL database');
          console.log('✅ Authentication system works with Supabase backend');
        } else {
          console.error('❌ Could not retrieve the new user from Supabase:', userError?.message);
        }
      } else {
        console.error('❌ FAILED! User count did not increase in Supabase.');
        console.log(`   Expected: ${initialCount + 1}, Got: ${afterCount}`);
        console.log('   This indicates the user was not saved to Supabase.');
      }
    } else {
      console.error('❌ API signup failed:', response.data.message);
    }

  } catch (error) {
    console.error('❌ Test failed with error:', error.message);
    if (error.response) {
      console.error('Response Error:', error.response.data);
    }
    if (error.message.includes('connection')) {
      console.log('\n💡 This error typically means your .env database credentials are incorrect.');
      console.log('📋 Please ensure your DATABASE_URL in .env is correct.');
    }
  }
}

async function testSupabaseConnection() {
  console.log('🔗 Testing Supabase connection...\n');

  try {
    // Try to query a simple count of users
    const { data, error } = await supabase
      .from('users')
      .select('*', { count: 'exact' });

    if (error) {
      console.error('❌ Supabase connection failed:', error.message);
      console.log('💡 Make sure your Supabase credentials in .env are correct');
      console.log('💡 Check SUPABASE_SERVICE_ROLE_KEY and DATABASE_URL');
      return false;
    }

    console.log('✅ Connected to Supabase successfully!');
    console.log('📊 Users in database:', data ? data.length || 0 : 0);
    return true;
  } catch (error) {
    console.error('❌ Supabase connection error:', error.message);
    return false;
  }
}

async function runTest() {
  console.log('🚀 Testing Supabase Integration for User Storage\n');
  console.log('=' .repeat(60));

  // First, test if we can connect to Supabase
  const connected = await testSupabaseConnection();
  if (!connected) {
    console.log('\n❌ Cannot connect to Supabase. Please check your configuration.');
    console.log('📋 Make sure you have updated the .env file with your actual Supabase credentials.');
    return;
  }

  console.log('\n' + '=' .repeat(60));
  await testUserStorageInSupabase();

  console.log('\n' + '=' .repeat(60));
  console.log('🏁 Test completed!');
}

runTest().catch(console.error);