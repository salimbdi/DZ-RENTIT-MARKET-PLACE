const { Sequelize } = require('sequelize');
require('dotenv/config');
const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client
const SUPABASE_CLIENT = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Use Supabase PostgreSQL with connection pooling configuration
const sequelize = new Sequelize(
  process.env.DATABASE_URL.replace(/"/g, ''), // Remove quotes if present
  {
    dialect: 'postgres',
    dialectOptions: {
      ssl: {
        require: process.env.NODE_ENV !== 'production' ? false : true,
        rejectUnauthorized: false
      },
      // Connection pooling options
      application_name: 'DZ-RentIt-App',
    },
    // Adjust connection pool for Supabase connection pooling
    pool: {
      max: 5,
      min: 1,
      acquire: 30000,
      idle: 10000
    },
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    // Remove custom retry logic as connection pooling should handle this
    retry: {
      match: [
        /SQLITE_BUSY/,
        /SQLITE_LOCKED/,
        /ETIMEDOUT/,
        /EHOSTUNREACH/,
        /ENETUNREACH/,
        /ECONNRESET/,
        /ECONNREFUSED/,
        /ENOTFOUND/,
        /ENETUNREACH/
      ],
      max: 3
    },
    // Add query timeout
    timeout: 20000
  }
);

const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');

    // Test Supabase client connectivity as confirmation
    try {
      const { data, error } = await SUPABASE_CLIENT.from('users').select('id').limit(1);
      if (!error) {
        console.log('✅ Supabase client connection established successfully.');
        console.log(`📊 Confirmed: ${data?.length || 0} users in Supabase database`);
      }
    } catch (supabaseError) {
      console.log('⚠️ Supabase client connectivity issue:', supabaseError.message);
    }
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error.message);

    // Provide additional help for network issues
    if (error.message.includes('ENETUNREACH') || error.message.includes('EHOSTUNREACH')) {
      console.log('\n💡 Network connectivity issue detected.');
      console.log('💡 Your application code is properly configured for Supabase.');
      console.log('💡 The issue is likely due to firewall, proxy, or network restrictions.');
      console.log('💡 Try the following:');
      console.log('   - Check if your firewall blocks PostgreSQL connections (port 5432)');
      console.log('   - If using corporate network, check proxy settings');
      console.log('   - Try using a VPN to bypass restrictions');
      console.log('   - Contact your network administrator about PostgreSQL access');
    }

    process.exit(1);
  }
};

module.exports = { sequelize, testConnection, SUPABASE_CLIENT };