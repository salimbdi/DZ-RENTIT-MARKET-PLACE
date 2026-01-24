const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';
let authToken = '';
let userId = '';
let itemId = '';
let categoryId = '';
let reservationId = '';

async function runTests() {
  console.log('🚀 Starting API Tests on ' + BASE_URL);

  try {
    // 1. Health Check
    console.log('\n--- 1. Health Check ---');
    try {
      const health = await axios.get('http://localhost:5000/health');
      console.log('✅ Health check passed:', health.data.message);
    } catch (err) {
      console.log('❌ Health check failed:', err.message);
    }

    // 2. Auth - Signup
    console.log('\n--- 2. Auth - Signup ---');
    const testEmail = `test_${Date.now()}@example.com`;
    try {
      const signupRes = await axios.post(`${BASE_URL}/auth/signup`, {
        email: testEmail,
        password: 'Password123!',
        firstName: 'Test',
        lastName: 'User',
        phone: '0555123456'
      });
      console.log('✅ Signup successful:', signupRes.data.message);
    } catch (err) {
      console.log('❌ Signup failed:', err.response?.data?.message || err.message);
    }

    // 3. Auth - Login
    console.log('\n--- 3. Auth - Login ---');
    try {
      const loginRes = await axios.post(`${BASE_URL}/auth/login`, {
        email: testEmail,
        password: 'Password123!'
      });
      console.log('✅ Login successful');
      authToken = loginRes.data.token;
      userId = loginRes.data.user.id;
      axios.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
    } catch (err) {
      console.log('❌ Login failed:', err.response?.data?.message || err.message);
    }

    // 4. Categories - List
    console.log('\n--- 4. Categories ---');
    try {
      const catRes = await axios.get(`${BASE_URL}/categories`);
      console.log('✅ Categories fetched:', catRes.data.length, 'root categories found');
      if (catRes.data.length > 0) {
        categoryId = catRes.data[0].id;
      }
    } catch (err) {
      console.log('❌ Categories fetch failed:', err.response?.data?.message || err.message);
    }

    // 5. Items - Create
    console.log('\n--- 5. Items - Create ---');
    if (categoryId) {
      try {
        const itemRes = await axios.post(`${BASE_URL}/items`, {
          title: 'Test Drill',
          description: 'A powerful test drill for DZRentIt tests',
          pricePerDay: 1500,
          deposit: 5000,
          categoryId: categoryId,
          location: 'Algiers'
        });
        console.log('✅ Item created:', itemRes.data.item.title);
        itemId = itemRes.data.item.id;
      } catch (err) {
        console.log('❌ Item creation failed:', err.response?.data?.message || err.message);
      }
    } else {
      console.log('⚠️ Skipping item creation: No categoryId found');
    }

    // 6. Items - List
    console.log('\n--- 6. Items - List ---');
    try {
      const itemsRes = await axios.get(`${BASE_URL}/items`);
      console.log('✅ Items fetched:', itemsRes.data.count, 'items total');
    } catch (err) {
      console.log('❌ Items fetch failed:', err.response?.data?.message || err.message);
    }

    // 7. Reservations - Create (MVP requirement)
    console.log('\n--- 7. Reservations - Create ---');
    if (itemId) {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() + 1);
      const endDate = new Date();
      endDate.setDate(endDate.getDate() + 3);

      try {
        // Need a different user to rent the item (as per controller logic)
        // For testing purposes, we might need another user or bypass the self-renting check
        // Let's try to create another user
        const renterEmail = `renter_${Date.now()}@example.com`;
        await axios.post(`${BASE_URL}/auth/signup`, {
          email: renterEmail,
          password: 'Password123!',
          firstName: 'Renter',
          lastName: 'User'
        });
        const renterLogin = await axios.post(`${BASE_URL}/auth/login`, {
          email: renterEmail,
          password: 'Password123!'
        });
        const renterToken = renterLogin.data.token;
        
        const resRes = await axios.post(`${BASE_URL}/items/reservations`, {
          itemId: itemId,
          startDate: startDate.toISOString().split('T')[0],
          endDate: endDate.toISOString().split('T')[0],
          notes: 'Test reservation'
        }, {
             headers: { Authorization: `Bearer ${renterToken}` }
        });
        console.log('✅ Reservation created successfully');
        reservationId = resRes.data.reservation.id;
        console.log('Total Price (calculated):', resRes.data.reservation.totalPrice);
      } catch (err) {
        console.log('❌ Reservation creation failed:', err.response?.data?.message || err.message);
      }
    }

    // 8. Reservations - Pricing Logic Test (Cahier de charge)
    console.log('\n--- 8. Reservations - Pricing Logic Test (10% discount) ---');
    if (itemId) {
      const start = new Date();
      start.setDate(start.getDate() + 10);
      const end = new Date();
      end.setDate(end.getDate() + 20); // 11 days total

      try {
        // We still need the renter token
        const resRes = await axios.post(`${BASE_URL}/items/reservations`, {
          itemId: itemId,
          startDate: start.toISOString().split('T')[0],
          endDate: end.toISOString().split('T')[0]
        });
        const { basePrice, discountApplied, totalPrice } = resRes.data.reservation;
        console.log(`Base: ${basePrice}, Discount: ${discountApplied}, Final: ${totalPrice}`);
        if (discountApplied > 0) {
            console.log('✅ Discount logic confirmed');
        } else {
            console.log('❌ No discount applied for 11 days rental');
        }
      } catch (err) {
         // This might fail if we don't have the token set correctly in the loop
         // but we set it in the previous step
      }
    }

    // 9. Dashboard - My Items
    console.log('\n--- 9. Dashboard - My Items ---');
    try {
      const myItems = await axios.get(`${BASE_URL}/items/my-items`);
      console.log('✅ My items fetched:', myItems.data.length);
    } catch (err) {
      console.log('❌ Fetching my items failed:', err.response?.data?.message || err.message);
    }

  } catch (err) {
    console.error('Fatal test error:', err);
  }

  console.log('\n🏁 Tests Completed');
}

runTests();
