const { sequelize } = require('../config/database');
const UserModel = require('./User');
const VerificationCodeModel = require('./VerificationCode');
const ConversationModel = require('./Conversation');
const MessageModel = require('./Message');
const ProductModel = require('./Product');
const RentalModel = require('./Rental');
// Initialize models
const User = UserModel(sequelize);
const VerificationCode = VerificationCodeModel(sequelize);
const Conversation = ConversationModel(sequelize);
const Message = MessageModel(sequelize);
const Product = ProductModel(sequelize);
const Rental = RentalModel(sequelize);


// Define relationships
// User - Product (owner)
User.hasMany(Product, {
  foreignKey: 'ownerId',
  as: 'products'
});
Product.belongsTo(User, {
  foreignKey: 'ownerId',
  as: 'owner'
});

// User - Rental (owner)
User.hasMany(Rental, {
  foreignKey: 'ownerId',
  as: 'ownedRentals'
});
// User - Rental (renter)
User.hasMany(Rental, {
  foreignKey: 'renterId',
  as: 'rentals'
});

// User - VerificationCode
User.hasMany(VerificationCode, {
  foreignKey: 'userId',
  as: 'verificationCodes'
});

Rental.belongsTo(User, {
  foreignKey: 'ownerId',
  as: 'owner'
});

Rental.belongsTo(User , {
  foreignKey: 'renterId',
  as: 'renter'
})

Product.hasMany(Rental, {
  foreignKey: 'productId',
  as: 'rentals'
});

Rental.belongsTo(Product, {
  foreignKey: 'productId',
  as: 'product'
});

VerificationCode.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

// User - Conversation (participant1)
User.hasMany(Conversation, {
  foreignKey: 'participant1Id',
  as: 'conversationsAsParticipant1'
});

Conversation.belongsTo(User, {
  foreignKey: 'participant1Id',
  as: 'participant1'
});

// User - Conversation (participant2)
User.hasMany(Conversation, {
  foreignKey: 'participant2Id',
  as: 'conversationsAsParticipant2'
});

Conversation.belongsTo(User, {
  foreignKey: 'participant2Id',
  as: 'participant2'
});

// Conversation - Message
Conversation.hasMany(Message, {
  foreignKey: 'conversationId',
  as: 'messages'
});

Message.belongsTo(Conversation, {
  foreignKey: 'conversationId',
  as: 'conversation'
});

// User - Message (sender)
User.hasMany(Message, {
  foreignKey: 'senderId',
  as: 'sentMessages'
});

Message.belongsTo(User, {
  foreignKey: 'senderId',
  as: 'sender'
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
  Conversation,
  Message,
  Product,
  Rental,
  syncDatabase
};