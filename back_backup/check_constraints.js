/**
 * Script to check foreign key constraints on the users table
 */

const { sequelize } = require('./src/models');
require('dotenv/config');

async function checkForeignKeyConstraints() {
  console.log('🔍 Checking foreign key constraints on the users table\n');
  
  try {
    // Connect to database
    await sequelize.authenticate();
    console.log('✅ Connected to database successfully');
    
    // Query to get foreign key constraints for the 'users' table
    const fkQuery = `
      SELECT 
        tc.table_name, 
        tc.constraint_name, 
        tc.constraint_type,
        kcu.column_name,
        ccu.table_name AS foreign_table_name,
        ccu.column_name AS foreign_column_name
      FROM information_schema.table_constraints AS tc
      JOIN information_schema.key_column_usage AS kcu
        ON tc.constraint_name = kcu.constraint_name
        AND tc.table_schema = kcu.table_schema
      JOIN information_schema.constraint_column_usage AS ccu
        ON ccu.constraint_name = tc.constraint_name
        AND ccu.table_schema = tc.table_schema
      WHERE tc.constraint_type = 'FOREIGN KEY' 
        AND tc.table_name = 'users'
        AND tc.table_schema = 'public';
    `;
    
    const [fkResults] = await sequelize.query(fkQuery);
    console.log('📋 Foreign Key Constraints on users table:', JSON.stringify(fkResults, null, 2));
    
    // Query to get all constraints for the users table
    const allConstraintsQuery = `
      SELECT 
        constraint_name,
        constraint_type
      FROM information_schema.table_constraints
      WHERE table_name = 'users'
        AND table_schema = 'public';
    `;
    
    const [allConstraintsResults] = await sequelize.query(allConstraintsQuery);
    console.log('\n📋 All Constraints on users table:', JSON.stringify(allConstraintsResults, null, 2));
    
    // Check for any self-referencing constraint on the users table
    const selfReferenceQuery = `
      SELECT 
        tc.constraint_name,
        tc.constraint_type,
        kcu.column_name,
        ccu.table_name AS referenced_table,
        ccu.column_name AS referenced_column
      FROM information_schema.table_constraints AS tc
      JOIN information_schema.key_column_usage AS kcu
        ON tc.constraint_name = kcu.constraint_name
        AND tc.table_schema = kcu.table_schema
      JOIN information_schema.constraint_column_usage AS ccu
        ON ccu.constraint_name = tc.constraint_name
        AND ccu.table_schema = tc.table_schema
      WHERE tc.table_name = 'users'
        AND tc.constraint_type = 'FOREIGN KEY'
        AND ccu.table_name = 'users';  -- Self-referencing
    `;
    
    const [selfRefResults] = await sequelize.query(selfReferenceQuery);
    console.log('\n📋 Self-referencing constraints:', JSON.stringify(selfRefResults, null, 2));
    
    // Also check for any constraints that might be causing the issue
    const allFkDetailsQuery = `
      SELECT 
        con.conname AS constraint_name,
        con.contype AS constraint_type,
        tbl1.relname AS table_name,
        col1.attname AS column_name,
        tbl2.relname AS foreign_table_name,
        col2.attname AS foreign_column_name
      FROM pg_constraint con
      JOIN pg_class tbl1 ON tbl1.oid = con.conrelid
      JOIN pg_class tbl2 ON tbl2.oid = con.confrelid
      JOIN pg_attribute col1 ON col1.attnum = con.conkey[1] AND col1.attrelid = tbl1.oid
      JOIN pg_attribute col2 ON col2.attnum = con.confkey[1] AND col2.attrelid = tbl2.oid
      WHERE tbl1.relname = 'users';
    `;
    
    const [allFkDetailsResults] = await sequelize.query(allFkDetailsQuery);
    console.log('\n📋 Detailed Constraint Information:', JSON.stringify(allFkDetailsResults, null, 2));
    
  } catch (error) {
    console.error('❌ Error checking constraints:', error.message);
    console.error('Stack trace:', error.stack);
  } finally {
    // Close the database connection
    await sequelize.close();
    console.log('\n🔒 Database connection closed');
  }
}

checkForeignKeyConstraints().catch(console.error);