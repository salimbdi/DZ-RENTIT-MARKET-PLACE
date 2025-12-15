/**
 * Script to create a user with the specified email using Supabase Auth API
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv/config');

async function createSupabaseUser() {
  console.log('🔍 Creating user with email: m_laghrour@estin.dz using Supabase Auth\n');
  
  try {
    // Initialize Supabase client with service role key (has admin privileges)
    const supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    );
    
    // Create a user via Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email: 'm_laghrour@estin.dz',
      password: 'TestPassword123!',
      email_confirm: true,  // Skip email verification
      user_metadata: {
        firstName: 'Mohamed',
        lastName: 'Laghrour'
      }
    });
    
    if (authError) {
      console.error('❌ Error creating user via Supabase Auth:', authError.message);
      return;
    }
    
    console.log('✅ User created via Supabase Auth successfully!');
    console.log('📋 Auth user details:', {
      id: authData.user.id,
      email: authData.user.email,
      emailConfirmed: authData.user.email_confirmed_at,
      createdAt: authData.user.created_at
    });
    
    // Now try to create the user in our app's users table with the same ID
    // First let's check if the users table already has a record with this ID
    console.log('\n🔍 Checking if corresponding entry exists in users table...');
    
    // Require the database models
    const { User, sequelize } = require('./src/models');
    
    try {
      await sequelize.authenticate();
      console.log('✅ Connected to database successfully');
      
      // Check if a user with this ID already exists in our users table
      const existingUser = await User.findByPk(authData.user.id);
      
      if (existingUser) {
        console.log('✅ User already exists in users table');
        console.log('📋 Existing user details:', {
          id: existingUser.id,
          email: existingUser.email,
          firstName: existingUser.firstName,
          lastName: existingUser.lastName,
          isEmailVerified: existingUser.isEmailVerified,
          createdAt: existingUser.createdAt
        });
      } else {
        console.log('📝 Creating corresponding user record in users table...');
        
        // Create a corresponding user in our users table with the same ID
        // To bypass the self-referencing constraint, we'll temporarily remove it if possible
        // But let's first try inserting without specifying the ID, then update
        
        // Actually, we can't do this due to the constraint. Let's check if we can temporarily disable constraints.
        // A better option might be to insert with raw: true to bypass model validations
        const { Op } = require('sequelize');
        
        // Try to insert the user with the exact UUID from Supabase (bypassing Sequelize validations)
        const insertResult = await sequelize.query(
          `INSERT INTO users (id, email, password, "firstName", "lastName", "phoneNumber", "isEmailVerified", "averageRating", "totalRatings", "createdAt", "updatedAt") 
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
          {
            replacements: [
              authData.user.id,
              'm_laghrour@estin.dz',
              '$2a$10$9JOgM5ehQHh4N0.hzOJ9qOqJvGp9x3Z.qC5vX1zLQ9oQ6N80q02pK', // bcrypt hash for 'TestPassword123!'
              'Mohamed',
              'Laghrour',
              '+213123456789',
              true,
              0.0,
              0,
            ],
            type: sequelize.QueryTypes.INSERT
          }
        );
        
        console.log('✅ Raw user insertion successful!');
        
        // Verify the user was inserted
        const insertedUser = await User.findByPk(authData.user.id);
        if (insertedUser) {
          console.log('📋 Successfully created user in users table:', {
            id: insertedUser.id,
            email: insertedUser.email,
            firstName: insertedUser.firstName,
            lastName: insertedUser.lastName,
            isEmailVerified: insertedUser.isEmailVerified,
            createdAt: insertedUser.createdAt
          });
        }
      }
      
      // Count total users in the database
      const userCount = await User.count();
      console.log(`📊 Total users in database: ${userCount}`);
      
      // Clean up - close connection
      await sequelize.close();
      console.log('\n🔒 Database connection closed');
    } catch (dbError) {
      console.error('❌ Error interacting with users table:', dbError.message);
      console.error('Stack trace:', dbError.stack);
    }
    
  } catch (error) {
    console.error('❌ Error in Supabase user creation:', error.message);
    console.error('Stack trace:', error.stack);
  }
}

createSupabaseUser().catch(console.error);