/**
 * Direct Supabase test using Supabase client instead of PostgreSQL driver
 */

require('dotenv/config');
const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function testSupabaseDirect() {
  console.log('🔍 Testing Supabase connection using Supabase client...\n');
  
  try {
    // Try to read from the users table
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .limit(1);

    if (error) {
      console.log('❌ Supabase request failed:', error.message);
      console.log('\n💡 This could mean:');
      console.log('   - Tables might not exist yet');
      console.log('   - Service role key might be incorrect');
      console.log('   - Network connectivity issues exist');
    } else {
      console.log('✅ Connected to Supabase successfully!');
      console.log('📊 Retrieved data from users table (or confirmed table exists)');
      console.log(`   Number of records returned: ${data.length}`);
      
      if (data.length > 0) {
        console.log('📋 Sample user:', JSON.stringify(data[0], null, 2));
      } else {
        console.log('   (No users in the table yet)');
      }
    }
    
    // Try to insert a test record to see if we can write
    console.log('\n📝 Testing write access...');
    const testEmail = `test_${Date.now()}@example.com`;
    
    const { data: insertData, error: insertError } = await supabase
      .from('users')
      .insert([{
        email: testEmail,
        password: 'temp_password',
        firstName: 'Test',
        lastName: 'User'
      }])
      .select();

    if (insertError) {
      console.log('⚠️  Could not insert test record:', insertError.message);
      console.log('💡 This is expected if the table does not exist yet');
    } else {
      console.log('✅ Successfully inserted a test record!');
      console.log('📋 Inserted user:', { email: insertData[0]?.email, id: insertData[0]?.id });
      
      // Clean up test record
      await supabase
        .from('users')
        .delete()
        .eq('email', testEmail);
        
      console.log('🧹 Test record cleaned up');
    }
    
  } catch (error) {
    console.error('💥 Unexpected error:', error.message);
    console.log('\n💡 This indicates a network connectivity issue.');
  }
}

testSupabaseDirect()
  .then(() => {
    console.log('\n🏁 Direct Supabase test completed!');
  })
  .catch(console.error);