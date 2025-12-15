/**
 * Supabase Database Initialization Script
 * This script helps to ensure the required tables exist in your Supabase database
 */

require('dotenv/config');
const { Pool } = require('pg');

// Get database connection details from environment
const connectionString = process.env.DATABASE_URL;

if (!connectionString || connectionString.includes('postgres_password')) {
  console.error('❌ Database connection string not properly configured!');
  console.error('📋 Please update your .env file with your actual Supabase connection details:');
  console.error('   1. Go to your Supabase Dashboard');
  console.error('   2. Navigate to Project Settings → Database');
  console.error('   3. Copy the "Connection string" for Direct URL');
  console.error('   4. Replace the placeholder values in your .env file');
  console.error('');
  console.error('   Example format:');
  console.error('   DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres');
  process.exit(1);
}

const pool = new Pool({
  connectionString: connectionString,
  ssl: {
    rejectUnauthorized: false
  }
});

// SQL statements to create tables if they don't exist
const createTablesSQL = `
-- Create users table if it doesn't exist
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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

-- Create verification_codes table if it doesn't exist
CREATE TABLE IF NOT EXISTS verification_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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

-- Enable Row Level Security (RLS) if needed (optional)
-- ALTER TABLE users ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE verification_codes ENABLE ROW LEVEL SECURITY;
`;

async function initDatabase() {
  const client = await pool.connect();
  
  try {
    console.log('🔄 Connecting to Supabase database...');
    
    // Execute the table creation queries
    await client.query(createTablesSQL);
    
    console.log('✅ Tables created successfully!');
    
    // Check if users table exists and count records
    const result = await client.query('SELECT COUNT(*) FROM users;');
    const userCount = parseInt(result.rows[0].count);
    console.log(`📊 Users table contains ${userCount} records`);
    
    // Check verification_codes table
    const codesResult = await client.query('SELECT COUNT(*) FROM verification_codes;');
    const codesCount = parseInt(codesResult.rows[0].count);
    console.log(`📝 Verification codes table contains ${codesCount} records`);
    
    console.log('\n✨ Database initialization completed successfully!');
    console.log('🎯 Your Supabase database is ready to use with the application.');
    
  } catch (error) {
    console.error('❌ Error initializing database:', error.message);
    throw error;
  } finally {
    client.release();
  }
}

// Run the initialization
initDatabase()
  .then(() => {
    console.log('\n🚀 Database setup complete! You can now run your application.');
    process.exit(0);
  })
  .catch(err => {
    console.error('\n💥 Database setup failed:', err.message);
    process.exit(1);
  });