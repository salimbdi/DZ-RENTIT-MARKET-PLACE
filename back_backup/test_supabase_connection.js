/**
 * Test script to check if Supabase is being used for user storage
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv/config');

// Initialize Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function testSupabaseConnection() {
  console.log('🔍 Testing Supabase connection...\n');

  try {
    // Test basic connectivity
    const { data: { user }, error } = await supabase.auth.admin.getUserById('test');
    console.log('Supabase auth test result:', user ? 'User found' : 'No user (expected for invalid ID)', error?.message || 'No error');
    
    // Try to list users table
    const { data, error: queryError } = await supabase
      .from('users') // Standard users table name
      .select('*')
      .limit(1);

    if (queryError) {
      console.log('❌ Supabase query failed:', queryError.message);
      console.log('💡 This could be because:');
      console.log('   - The "users" table doesn\'t exist in Supabase');
      console.log('   - The service role key doesn\'t have sufficient permissions');
      console.log('   - The Supabase project doesn\'t have the required tables');
    } else {
      console.log('✅ Connected to Supabase users table');
      console.log('   Found records:', data?.length || 0);
      if (data && data.length > 0) {
        console.log('   Sample record:', JSON.stringify(data[0], null, 2));
      }
    }
  } catch (error) {
    console.log('❌ Supabase connection error:', error.message);
  }
}

async function testLocalDatabase() {
  console.log('\n🔍 Testing local database...\n');

  try {
    // Import local database configuration
    const { sequelize } = require('./src/config/database');
    const { User } = require('./src/models');
    
    // Test local database
    await sequelize.authenticate();
    console.log('✅ Local database connection: SUCCESS');
    
    // Count users in local database
    const userCount = await User.count();
    console.log('📊 Local database users count:', userCount);
    
    if (userCount > 0) {
      const sampleUser = await User.findOne({
        attributes: ['id', 'email', 'firstName', 'lastName', 'isEmailVerified', 'createdAt']
      });
      console.log('📋 Sample local user:', JSON.stringify(sampleUser.toJSON(), null, 2));
    }
  } catch (error) {
    console.log('❌ Local database connection error:', error.message);
  }
}

async function compareStorage() {
  console.log('=' .repeat(60));
  console.log('📋 STORAGE COMPARISON RESULTS');
  console.log('=' .repeat(60));
  
  console.log('\n⚠️  IMPORTANT: Based on code inspection:');
  console.log('   - Your application currently uses LOCAL DATABASE (SQLite)');
  console.log('   - The Supabase configuration exists in .env but is NOT USED in the code');
  console.log('   - User data is stored in local "database.sqlite" file');
  console.log('   - Authentication is handled locally with JWT tokens');
  
  await testSupabaseConnection();
  await testLocalDatabase();
  
  console.log('\n' + '='.repeat(60));
  console.log('🎯 CONCLUSION');
  console.log('='.repeat(60));
  console.log('   Your current auth and user data is stored in local SQLite database');
  console.log('   NOT in Supabase, despite having Supabase environment variables.');
  console.log('   To use Supabase instead, significant code changes would be needed.');
}

compareStorage().catch(console.error);