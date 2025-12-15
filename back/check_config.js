/**
 * Configuration Check Script
 * This script checks if your .env configuration is properly set up for Supabase
 */

require('dotenv/config');

console.log('🔍 Supabase Configuration Check\n');
console.log('=' .repeat(50));

// Check if all required environment variables are present
const requiredVars = [
  'SUPABASE_URL',
  'SUPABASE_SERVICE_ROLE_KEY',
  'DATABASE_URL',
  'DB_HOST',
  'DB_PORT',
  'DB_USER',
  'DB_PASSWORD',
  'DB_NAME'
];

let allConfigured = true;

for (const varName of requiredVars) {
  const value = process.env[varName];
  if (!value || value.includes('[YOUR-PASSWORD]') || value.includes('postgres_password')) {
    console.log(`❌ ${varName}: MISSING or using placeholder`);
    allConfigured = false;
  } else {
    console.log(`✅ ${varName}: Configured`);
  }
}

console.log('\n' + '=' .repeat(50));

if (allConfigured) {
  console.log('✅ All environment variables are properly configured!');
  console.log('\n📋 Your configuration:');
  console.log(`   Database Host: ${process.env.DB_HOST}`);
  console.log(`   Database Port: ${process.env.DB_PORT}`);
  console.log(`   Database User: ${process.env.DB_USER}`);
  console.log(`   Database Name: ${process.env.DB_NAME}`);
  console.log(`   Supabase URL: ${process.env.SUPABASE_URL}`);
  
  console.log('\n⚠️  Note: If you are getting connection errors, it might be due to:');
  console.log('   - Network restrictions/firewall');
  console.log('   - Corporate proxy settings');
  console.log('   - Geographic restrictions');
  console.log('   - VPN requirements');
  console.log('   - IPv6 network issues');
  
  console.log('\n💡 To test network connectivity:');
  console.log('   - Try pinging the database host: ping db.your-project.supabase.co');
  console.log('   - Check if you can access Supabase from your network');
  console.log('   - Consider using a VPN if you have network restrictions');
  
} else {
  console.log('❌ Some environment variables are missing or using placeholders!');
  console.log('📋 Please update your .env file with your actual Supabase credentials.');
}

console.log('\n🚀 When network is working, run:');
console.log('   npm run init-db  # to initialize tables');
console.log('   npm run dev      # to start the server');
console.log('   npm run test-storage  # to test user storage in Supabase');