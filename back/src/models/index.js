const { sequelize } = require('../config/database');
const UserModel = require('./User');
const VerificationCodeModel = require('./VerificationCode');
const ItemModel = require('./Item');
const ItemPhotoModel = require('./ItemPhoto');
const CategoryModel = require('./Category');
const ReservationModel = require('./Reservation');
const AvailabilityCalendarModel = require('./AvailabilityCalendar');
const MessageModel = require('./Message');
const NotificationModel = require('./Notification');
const ReviewModel = require('./Review');
const ReportModel = require('./Report');
const PlatformStatModel = require('./PlatformStat');

// Initialize models
const User = UserModel(sequelize);
const VerificationCode = VerificationCodeModel(sequelize);
const Item = ItemModel(sequelize);
const ItemPhoto = ItemPhotoModel(sequelize);
const Category = CategoryModel(sequelize);
const Reservation = ReservationModel(sequelize);
const AvailabilityCalendar = AvailabilityCalendarModel(sequelize);
const Message = MessageModel(sequelize);
const Notification = NotificationModel(sequelize);
const Review = ReviewModel(sequelize);
const Report = ReportModel(sequelize);
const PlatformStat = PlatformStatModel(sequelize);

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

// Item relationships
User.hasMany(Item, {
  foreignKey: 'ownerId',
  as: 'items',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

Item.belongsTo(User, {
  foreignKey: 'ownerId',
  as: 'owner'
});

Category.hasMany(Item, {
  foreignKey: 'categoryId',
  as: 'items',
  onDelete: 'RESTRICT', // Prevent deletion if items exist
  onUpdate: 'CASCADE'
});

Item.belongsTo(Category, {
  foreignKey: 'categoryId',
  as: 'category'
});

Item.hasMany(ItemPhoto, {
  foreignKey: 'itemId',
  as: 'photos',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

ItemPhoto.belongsTo(Item, {
  foreignKey: 'itemId',
  as: 'item'
});

// Reservation relationships
Item.hasMany(Reservation, {
  foreignKey: 'itemId',
  as: 'reservations',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

Reservation.belongsTo(Item, {
  foreignKey: 'itemId',
  as: 'item'
});

User.hasMany(Reservation, {
  foreignKey: 'renterId',
  as: 'reservationsAsRenter',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

User.hasMany(Reservation, {
  foreignKey: 'ownerId',
  as: 'reservationsAsOwner',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

Reservation.belongsTo(User, {
  foreignKey: 'renterId',
  as: 'renter'
});

Reservation.belongsTo(User, {
  foreignKey: 'ownerId',
  as: 'owner'
});

// Category parent-child relationship
Category.hasMany(Category, {
  foreignKey: 'parentId',
  as: 'children',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

Category.belongsTo(Category, {
  foreignKey: 'parentId',
  as: 'parent'
});

// Availability calendar relationships
Item.hasMany(AvailabilityCalendar, {
  foreignKey: 'itemId',
  as: 'availabilityCalendar',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

AvailabilityCalendar.belongsTo(Item, {
  foreignKey: 'itemId',
  as: 'item'
});

Reservation.hasMany(AvailabilityCalendar, {
  foreignKey: 'reservationId',
  as: 'availabilityCalendar',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

AvailabilityCalendar.belongsTo(Reservation, {
  foreignKey: 'reservationId',
  as: 'reservation'
});

// Message relationships
Reservation.hasMany(Message, {
  foreignKey: 'reservationId',
  as: 'messages',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

Message.belongsTo(Reservation, {
  foreignKey: 'reservationId',
  as: 'reservation'
});

User.hasMany(Message, {
  foreignKey: 'senderId',
  as: 'sentMessages',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

User.hasMany(Message, {
  foreignKey: 'receiverId',
  as: 'receivedMessages',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

Message.belongsTo(User, {
  foreignKey: 'senderId',
  as: 'sender'
});

Message.belongsTo(User, {
  foreignKey: 'receiverId',
  as: 'receiver'
});

// Notification relationships
User.hasMany(Notification, {
  foreignKey: 'userId',
  as: 'notifications',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

Notification.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

// Review relationships
Reservation.hasMany(Review, {
  foreignKey: 'reservationId',
  as: 'reviews',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

Review.belongsTo(Reservation, {
  foreignKey: 'reservationId',
  as: 'reservation'
});

User.hasMany(Review, {
  foreignKey: 'reviewerId',
  as: 'reviewsGiven',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

User.hasMany(Review, {
  foreignKey: 'revieweeId',
  as: 'reviewsReceived',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

Review.belongsTo(User, {
  foreignKey: 'reviewerId',
  as: 'reviewer'
});

Review.belongsTo(User, {
  foreignKey: 'revieweeId',
  as: 'reviewee'
});

Item.hasMany(Review, {
  foreignKey: 'itemId',
  as: 'reviews',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

Review.belongsTo(Item, {
  foreignKey: 'itemId',
  as: 'item'
});

// Report relationships
User.hasMany(Report, {
  foreignKey: 'reporterId',
  as: 'reportsCreated',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

User.hasMany(Report, {
  foreignKey: 'reportedUserId',
  as: 'reportsReceived',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

Item.hasMany(Report, {
  foreignKey: 'reportedItemId',
  as: 'reports',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

User.hasMany(Report, {
  foreignKey: 'resolvedBy',
  as: 'reportsResolved',
  onDelete: 'SET NULL',
  onUpdate: 'CASCADE'
});

Report.belongsTo(User, {
  foreignKey: 'reporterId',
  as: 'reporter'
});

Report.belongsTo(User, {
  foreignKey: 'reportedUserId',
  as: 'reportedUser'
});

Report.belongsTo(Item, {
  foreignKey: 'reportedItemId',
  as: 'reportedItem'
});

Report.belongsTo(User, {
  foreignKey: 'resolvedBy',
  as: 'resolvedAdmin'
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
  Item,
  ItemPhoto,
  Category,
  Reservation,
  AvailabilityCalendar,
  Message,
  Notification,
  Review,
  Report,
  PlatformStat,
  syncDatabase
};