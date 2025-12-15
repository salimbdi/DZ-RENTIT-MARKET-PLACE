const { Sequelize } = require('sequelize');
require('dotenv/config');
const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client (for auth and file storage if needed)
const SUPABASE_CLIENT = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Determine which database to use based on environment
const isDocker = process.env.NODE_ENV === 'production' || process.env.DOCKER_ENV === 'true';
const isLocalDev = process.env.NODE_ENV === 'development' && !isDocker;

// Configure database connection
const sequelize = new Sequelize(
  process.env.DATABASE_URL ||
  `postgresql://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || 5432}/${process.env.DB_NAME}`,
  {
    dialect: 'postgres',
    dialectOptions: {
      ssl: process.env.DB_SSL === 'true' ? {
        require: true,
        rejectUnauthorized: false
      } : undefined,
      // Connection pooling options
      application_name: 'DZ-RentIt-App',
    },
    // Connection pool configuration
    pool: {
      max: 10,
      min: 2,
      acquire: 30000,
      idle: 10000
    },
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    // Retry configuration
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

    // Determine if we're using local DB or Supabase
    const usingLocalDB = process.env.DATABASE_URL && process.env.DATABASE_URL.includes('localhost');
    const usingDockerDB = process.env.DATABASE_URL && process.env.DATABASE_URL.includes('db:');

    if (usingLocalDB || usingDockerDB) {
      console.log('✅ Connected to local PostgreSQL database');
    } else {
      // Test Supabase client connectivity
      try {
        const { data, error } = await SUPABASE_CLIENT.from('users').select('id').limit(1);
        if (!error) {
          console.log('✅ Supabase client connection established successfully.');
          console.log(`📊 Confirmed: ${data?.length || 0} users in Supabase database`);
        } else {
          console.log('⚠️  Supabase client connectivity issue:', error.message);
        }
      } catch (supabaseError) {
        console.log('⚠️  Supabase client connectivity issue:', supabaseError.message);
      }
    }

  } catch (error) {
    console.error('❌ Unable to connect to the database:', error.message);

    // Provide guidance for different scenarios
    if (error.message.includes('ENETUNREACH') || error.message.includes('EHOSTUNREACH')) {
      console.log('\n💡 Network connectivity issue detected.');
      console.log('💡 The application cannot reach the database server.');
      console.log('💡 Check if your database service is running.');
    } else {
      console.log('\n💡 Database connection failed. Please verify your database connection settings:');
      console.log(`   - DB_HOST: ${process.env.DB_HOST}`);
      console.log(`   - DB_PORT: ${process.env.DB_PORT}`);
      console.log(`   - DB_USER: ${process.env.DB_USER}`);
      console.log(`   - DB_NAME: ${process.env.DB_NAME}`);
    }

    process.exit(1);
  }
};

module.exports = { sequelize, testConnection, SUPABASE_CLIENT };