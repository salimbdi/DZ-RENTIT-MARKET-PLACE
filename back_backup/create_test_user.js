/**
 * Test script to create a user with the specified email and check if it's saved in the database
 */

const { User, sequelize } = require('./src/models');
require('dotenv/config');

async function createTestUser() {
  console.log('🔍 Creating test user with email: m_laghrour@estin.dz\n');
  
  try {
    // Connect to database
    await sequelize.authenticate();
    console.log('✅ Connected to database successfully');
    
    // Check if user already exists
    const existingUser = await User.findOne({ where: { email: 'm_laghrour@estin.dz' } });
    if (existingUser) {
      console.log('⚠️  User with email m_laghrour@estin.dz already exists in the database');
      console.log('📋 Existing user details:', {
        id: existingUser.id,
        email: existingUser.email,
        firstName: existingUser.firstName,
        lastName: existingUser.lastName,
        isEmailVerified: existingUser.isEmailVerified,
        createdAt: existingUser.createdAt
      });
      return;
    }
    
    // Create a new user
    const testUser = await User.create({
      email: 'm_laghrour@estin.dz',
      password: 'TestPassword123!', // Using a test password
      firstName: 'Mohamed',
      lastName: 'Laghrour',
      phoneNumber: '+213123456789'
    });
    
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
    
  } catch (error) {
    console.error('❌ Error creating test user:', error.message);
    console.error('Stack trace:', error.stack);
  } finally {
    // Close the database connection
    await sequelize.close();
    console.log('\n🔒 Database connection closed');
  }
}

createTestUser().catch(console.error);