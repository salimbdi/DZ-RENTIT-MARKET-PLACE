/**
 * Final verification script to confirm the user m_laghrour@estin.dz exists in the database
 */

const { User, sequelize } = require('./src/models');
require('dotenv/config');

async function finalVerification() {
  console.log('🔍 Final verification: Checking if user m_laghrour@estin.dz exists in the database\n');
  
  try {
    // Connect to database
    await sequelize.authenticate();
    console.log('✅ Connected to database successfully');
    
    // Query for the specific user
    const user = await User.findOne({ 
      where: { 
        email: 'm_laghrour@estin.dz' 
      } 
    });
    
    if (user) {
      console.log('✅ SUCCESS: User m_laghrour@estin.dz was found in the database!');
      console.log('📋 User details:');
      console.log('   ID:', user.id);
      console.log('   Email:', user.email);
      console.log('   First Name:', user.firstName);
      console.log('   Last Name:', user.lastName);
      console.log('   Phone Number:', user.phoneNumber);
      console.log('   Email Verified:', user.isEmailVerified);
      console.log('   Average Rating:', user.averageRating);
      console.log('   Created At:', user.createdAt);
      console.log('   Updated At:', user.updatedAt);
    } else {
      console.log('❌ FAILURE: User m_laghrour@estin.dz was NOT found in the database!');
    }
    
    // Count total users
    const totalCount = await User.count();
    console.log(`\n📊 Total number of users in database: ${totalCount}`);
    
    // Show all users
    const allUsers = await User.findAll({
      attributes: ['id', 'email', 'firstName', 'lastName', 'isEmailVerified', 'createdAt']
    });
    
    console.log('\n📋 All users in database:');
    allUsers.forEach((usr, index) => {
      console.log(`${index + 1}. ${usr.firstName} ${usr.lastName} (${usr.email}) - ID: ${usr.id}`);
    });
    
  } catch (error) {
    console.error('❌ Error during verification:', error.message);
    console.error('Stack trace:', error.stack);
  } finally {
    // Close the database connection
    await sequelize.close();
    console.log('\n🔒 Database connection closed');
  }
}

finalVerification().catch(console.error);