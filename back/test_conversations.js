const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

async function testConversations() {
  console.log('🧪 Testing Conversations Endpoint...\n');

  try {
    // Test 1: Login as first user
    console.log('1️⃣ Logging in as User 1...');
    const login1 = await axios.post(`${BASE_URL}/api/auth/login`, {
      email: 's_bdirina@estin.dz', // Replace with actual test user email
      password: 'your-password' // Replace with actual password
    });
    
    if (!login1.data.success) {
      console.log('❌ Login failed:', login1.data.message);
      return;
    }
    
    const token1 = login1.data.data.token;
    console.log('✅ User 1 logged in successfully');
    console.log('   User ID:', login1.data.data.user.id);
    console.log('   Name:', login1.data.data.user.firstName, login1.data.data.user.lastName);
    
    // Test 2: Get conversations for user 1
    console.log('\n2️⃣ Getting conversations for User 1...');
    try {
      const conversations1 = await axios.get(`${BASE_URL}/api/chat/conversations`, {
        headers: { Authorization: `Bearer ${token1}` }
      });
      
      console.log('✅ Conversations retrieved successfully');
      console.log('   Number of conversations:', conversations1.data.data.conversations.length);
      
      if (conversations1.data.data.conversations.length > 0) {
        console.log('\n   Conversations:');
        conversations1.data.data.conversations.forEach((conv, index) => {
          console.log(`   ${index + 1}. Conversation ID: ${conv.id}`);
          console.log(`      Participant 1: ${conv.participant1?.firstName} ${conv.participant1?.lastName}`);
          console.log(`      Participant 2: ${conv.participant2?.firstName} ${conv.participant2?.lastName}`);
          console.log(`      Last Message: ${conv.messages?.[0]?.content || 'No messages'}`);
        });
      } else {
        console.log('   No conversations found (this is normal if no conversations exist yet)');
      }
    } catch (error) {
      console.error('❌ Error getting conversations:', error.response?.data || error.message);
      if (error.response?.data) {
        console.error('   Full error:', JSON.stringify(error.response.data, null, 2));
      }
    }

    // Test 3: Login as second user
    console.log('\n3️⃣ Logging in as User 2...');
    const login2 = await axios.post(`${BASE_URL}/api/auth/login`, {
      email: 'sbd4376@gmail.com', // Replace with actual test user email
      password: 'your-password' // Replace with actual password
    });
    
    if (!login2.data.success) {
      console.log('❌ Login failed:', login2.data.message);
      return;
    }
    
    const token2 = login2.data.data.token;
    console.log('✅ User 2 logged in successfully');
    console.log('   User ID:', login2.data.data.user.id);
    
    // Test 4: Get conversations for user 2
    console.log('\n4️⃣ Getting conversations for User 2...');
    try {
      const conversations2 = await axios.get(`${BASE_URL}/api/chat/conversations`, {
        headers: { Authorization: `Bearer ${token2}` }
      });
      
      console.log('✅ Conversations retrieved successfully');
      console.log('   Number of conversations:', conversations2.data.data.conversations.length);
    } catch (error) {
      console.error('❌ Error getting conversations:', error.response?.data || error.message);
      if (error.response?.data) {
        console.error('   Full error:', JSON.stringify(error.response.data, null, 2));
      }
    }

    console.log('\n✅ Test completed!');

  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response:', error.response.data);
    }
  }
}

// Run the test
testConversations();

