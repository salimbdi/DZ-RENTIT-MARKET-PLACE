const { Sequelize } = require('sequelize');
require('dotenv/config');

// Use SQLite for local development if PostgreSQL is not available
const useSQLite = process.env.USE_SQLITE === 'true' || !process.env.DB_HOST || process.env.NODE_ENV === 'testing';

let sequelize;

if (useSQLite) {
  // Use SQLite for local testing
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite',
    logging: process.env.NODE_ENV === 'development' ? console.log : false
  });
} else {
  // Use PostgreSQL
  const dbHost = process.env.DB_HOST;
  const isSupabasePooler = dbHost && dbHost.includes('pooler.supabase.com');
  const isSupabaseHost = dbHost && (dbHost.includes('supabase.co') || isSupabasePooler);

  sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
      host: dbHost,
      port: parseInt(
        // Supabase transaction pooler defaults to 6543, regular Postgres is 5432
        process.env.DB_PORT || (isSupabasePooler ? '6543' : '5432')
      ),
      dialect: 'postgres',
      logging: process.env.NODE_ENV === 'development' ? console.log : false,
      dialectOptions: isSupabaseHost
        ? {
            ssl: {
              require: true,
              rejectUnauthorized: false
            }
          }
        : {},
      pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
      }
    }
  );
}

const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error.message);
    // Throw instead of exiting to allow the server to continue for Supabase-only flows
    throw error;
  }
};

module.exports = { sequelize, testConnection };
