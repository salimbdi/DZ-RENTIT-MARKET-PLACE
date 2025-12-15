/**
 * Script to check database structure and create a test user with email m_laghrour@estin.dz
 */

const { User, VerificationCode, sequelize } = require('./src/models');
require('dotenv/config');

async function checkDatabaseAndCreateUser() {
  console.log('🔍 Checking database structure and attempting to create user with email: m_laghrour@estin.dz\n');
  
  try {
    // Connect to database
    await sequelize.authenticate();
    console.log('✅ Connected to database successfully');
    
    // Check what tables exist
    const tables = await sequelize.showAllSchemas();
    console.log('📋 Available schemas/tables:', JSON.stringify(tables, null, 2));
    
    // Check users table details
    const userTableInfo = await sequelize.getQueryInterface().describeTable('users');
    console.log('📋 Users table structure:', JSON.stringify(userTableInfo, null, 2));
    
    // Check verification_codes table details
    try {
      const verifTableInfo = await sequelize.getQueryInterface().describeTable('verification_codes');
      console.log('📋 Verification codes table structure:', JSON.stringify(verifTableInfo, null, 2));
    } catch (e) {
      console.log('📋 Verification codes table may not exist yet:', e.message);
    }
    
    // Check if user already exists
    console.log('\n🔍 Checking if user already exists...');
    const existingUser = await User.findOne({ where: { email: 'm_laghrour@estin.dz' } });
    if (existingUser) {
      console.log('✅ User with email m_laghrour@estin.dz already exists in the database');
      console.log('📋 Existing user details:', {
        id: existingUser.id,
        email: existingUser.email,
        firstName: existingUser.firstName,
        lastName: existingUser.lastName,
        isEmailVerified: existingUser.isEmailVerified,
        createdAt: existingUser.createdAt
      });
      console.log('📊 Total users in database:', await User.count());
      return;
    }
    
    console.log('\n📝 Attempting to create new user...');
    // Try to create a new user with a simpler approach
    const userData = {
      email: 'm_laghrour@estin.dz',
      password: 'TestPassword123!',
      firstName: 'Mohamed',
      lastName: 'Laghrour',
      phoneNumber: '+213123456789'
    };
    
    const testUser = await User.build(userData); // Build first without saving
    
    // Try to save and handle potential errors
    try {
      await testUser.save();
      console.log('✅ User created successfully!');
      console.log('📋 New user details:', {
        id: testUser.id,
        email: testUser.email,
        firstName: testUser.firstName,
        lastName: testUser.lastName,
        isEmailVerified: testUser.isEmailVerified,
        createdAt: testUser.createdAt
      });
      
      // Verify the user was actually saved by querying for it
      const savedUser = await User.findOne({ where: { email: 'm_laghrour@estin.dz' } });
      if (savedUser) {
        console.log('\n✅ Verification: User was successfully saved to the database');
        console.log('📊 Total users in database after creation:', await User.count());
      } else {
        console.log('\n❌ Verification: User was not found in the database after creation');
      }
    } catch (saveError) {
      console.error('❌ Error saving user:', saveError.message);
      
      // Check if it's due to duplicate email
      if (saveError.original && saveError.original.code === '23505') {
        console.log('💡 This might be a duplicate key error (email already exists)');
      }
      throw saveError;
    }
    
  } catch (error) {
    console.error('❌ Error in database operation:', error.message);
    console.error('Stack trace:', error.stack);
  } finally {
    // Close the database connection
    await sequelize.close();
    console.log('\n🔒 Database connection closed');
  }
}

checkDatabaseAndCreateUser().catch(console.error);