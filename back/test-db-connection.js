const { Pool } = require('pg');

// Load environment variables
require('dotenv').config();

async function testConnection() {
  const { DATABASE_URL } = process.env;
  
  if (!DATABASE_URL) {
    console.error('DATABASE_URL is not defined in .env file');
    return;
  }

  console.log('Testing connection to:', DATABASE_URL.replace(/:([^@]+)@/, ':***@'));

  // Configure the pool with SSL settings for Supabase
  const pool = new Pool({
    connectionString: DATABASE_URL,
    ssl: {
      rejectUnauthorized: false // Needed for Supabase connection
    }
  });

  try {
    const client = await pool.connect();
    console.log('✓ Successfully connected to Supabase database!');
    
    // Test a simple query
    const result = await client.query('SELECT version();');
    console.log('Database version:', result.rows[0].version);
    
    client.release();
    console.log('✓ Connection test completed successfully!');
  } catch (err) {
    console.error('✗ Database connection failed:', err.message);
  } finally {
    await pool.end();
  }
}

testConnection();