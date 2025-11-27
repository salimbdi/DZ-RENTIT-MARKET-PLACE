const { sequelize } = require('../config/database');
const UserModel = require('./User');
const VerificationCodeModel = require('./VerificationCode');

// Initialize models
const User = UserModel(sequelize);
const VerificationCode = VerificationCodeModel(sequelize);

// Define relationships
User.hasMany(VerificationCode, {
  foreignKey: 'userId',
  as: 'verificationCodes'
});

VerificationCode.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

// Sync database (create tables if they don't exist)
const syncDatabase = async () => {
  try {
    // For SQLite, use force: false and alter: false to avoid foreign key issues
    const dialect = sequelize.getDialect();
    if (dialect === 'sqlite') {
      await sequelize.sync({ force: false });
    } else {
      await sequelize.sync({ alter: true });
    }
    console.log('✅ Database synced successfully.');
  } catch (error) {
    console.error('❌ Error syncing database:', error);
    throw error;
  }
};

module.exports = {
  sequelize,
  User,
  VerificationCode,
  syncDatabase
};