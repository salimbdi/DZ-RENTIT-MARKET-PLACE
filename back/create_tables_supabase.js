/**
 * Create tables in Supabase using the SQL Editor functionality via API
 * This approach uses HTTP requests instead of direct PostgreSQL connection
 */

require('dotenv/config');
const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function createTablesUsingSQL() {
  console.log('🔍 Attempting to create tables in Supabase...\n');
  console.log('💡 Note: We will use Supabase Database SQL Editor to create tables');
  console.log('💡 This requires running SQL queries through the API\n');

  // Test if we can connect
  try {
    // First, let's check if tables already exist by trying to query them
    console.log('📊 Checking if users table exists...');
    const { error: usersError } = await supabase
      .from('users')
      .select('id')
      .limit(1);

    if (usersError && usersError.code === '42P01') { // Table does not exist error
      console.log('⚠️  Users table does not exist - needs to be created');
      
      console.log('\n📝 To create the tables, please:');
      console.log('   1. Go to your Supabase Dashboard: https://supabase.com/dashboard');
      console.log('   2. Select your project: rgnrfuxggmbilpzvpmhv');
      console.log('   3. Go to Database → SQL Editor');
      console.log('   4. Run the following SQL to create the tables:\n');
      
      console.log('```sql');
      console.log(`-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  firstName VARCHAR(255) NOT NULL,
  lastName VARCHAR(255) NOT NULL,
  phoneNumber VARCHAR(50),
  isEmailVerified BOOLEAN DEFAULT FALSE,
  profilePicture VARCHAR(500),
  averageRating DECIMAL(2,1) DEFAULT 0.0,
  totalRatings INTEGER DEFAULT 0,
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updatedAt TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create verification_codes table
CREATE TABLE IF NOT EXISTS verification_codes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  userId UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  code VARCHAR(6) NOT NULL,
  expiresAt TIMESTAMP WITH TIME ZONE NOT NULL,
  isUsed BOOLEAN DEFAULT FALSE,
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updatedAt TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_verification_codes_user_id ON verification_codes(userId);
CREATE INDEX IF NOT EXISTS idx_verification_codes_code ON verification_codes(code);
CREATE INDEX IF NOT EXISTS idx_verification_codes_expires_at ON verification_codes(expiresAt) WHERE isUsed = false;
`);
      console.log('```\n');
      
      console.log('📋 After creating the tables, your application will work properly!');
    } else if (!usersError) {
      console.log('✅ Users table already exists');
      
      // Check verification_codes table
      const { error: codesError } = await supabase
        .from('verification_codes')
        .select('id')
        .limit(1);

      if (codesError && codesError.code === '42P01') {
        console.log('⚠️  Verification codes table does not exist - needs to be created');
        console.log('\n💡 Run the verification_codes table creation SQL in your Supabase SQL Editor');
      } else if (!codesError) {
        console.log('✅ Verification codes table already exists');
        console.log('✅ Both tables are ready! Your application should work now.');
      }
    } else {
      console.log('❌ Error checking users table:', usersError.message);
    }

  } catch (error) {
    console.error('💥 Error during table check:', error.message);
  }
}

async function testApplicationReadiness() {
  console.log('\n' + '✅'.repeat(50));
  console.log('APPLICATION READINESS ASSESSMENT');
  console.log('✅'.repeat(50));

  const { error } = await supabase
    .from('users')
    .select('id')
    .limit(1);

  if (error && error.code === '42P01') {
    console.log('❌ Tables do not exist in your Supabase database');
    console.log('💡 Please create the tables using the SQL from the previous output');
  } else if (!error) {
    console.log('✅ Tables exist and are accessible via Supabase client');
    
    // Count existing users
    const { count, error: countError } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true });

    if (!countError) {
      console.log(`📊 Current user count in your Supabase database: ${count}`);
    }
    
    console.log('✅ Your application code is ready and configured for Supabase!');
    console.log('✅ Once tables exist, your application will save users to Supabase');
  } else {
    console.log('❌ Unexpected error:', error.message);
  }

  console.log('\n🚀 Once tables are created, start your application with:');
  console.log('   npm run dev');
  console.log('\n📋 Then test user signup and verify it in Supabase!');
}

createTablesUsingSQL()
  .then(() => testApplicationReadiness())
  .then(() => {
    console.log('\n🏁 Table creation guide completed!');
  })
  .catch(console.error);