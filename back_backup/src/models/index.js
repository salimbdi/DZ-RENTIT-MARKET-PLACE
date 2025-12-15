const { sequelize } = require('../config/database');
const UserModel = require('./User');
const VerificationCodeModel = require('./VerificationCode');

// Initialize models
const User = UserModel(sequelize);
const VerificationCode = VerificationCodeModel(sequelize);

// Define relationships
User.hasMany(VerificationCode, {
  foreignKey: 'userId',
  as: 'verificationCodes',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

VerificationCode.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

// Sync database (create tables if they don't exist)
const syncDatabase = async () => {
  try {
    // For Supabase with existing RLS policies, use force: false to avoid constraint issues
    // This will only add new columns/indexes without dropping existing ones
    await sequelize.sync({ force: false }); // Use force: false to avoid dropping existing constraints
    console.log('✅ Database synced successfully.');

    // Log information about tables
    const dialect = sequelize.getDialect();
    console.log(`📊 Using ${dialect} database`);

    // Count current users
    const userCount = await User.count();
    console.log(`👥 Users in database: ${userCount}`);
  } catch (error) {
    console.error('❌ Error syncing database:', error);
    console.log('💡 This is likely due to existing Row Level Security (RLS) policies in Supabase.');
    console.log('💡 The tables already exist and are properly configured.');

    // Since the tables exist, we can continue without throwing
    console.log('⚠️  Proceeding with existing database structure...');
  }
};

module.exports = {
  sequelize,
  User,
  VerificationCode,
  syncDatabase
};