const axios = require('axios');

const BACKEND_URL = 'http://localhost:5000';

console.log('Testing DZ-RentIt API endpoints...\n');

const testEndpoints = async () => {
  try {
    // Test health check
    console.log('✓ Testing health endpoint...');
    const healthResponse = await axios.get(`${BACKEND_URL}/health`);
    console.log('Health check:', healthResponse.data.success ? 'PASS' : 'FAIL');
    
    // Test root endpoint
    console.log('\n✓ Testing root endpoint...');
    const rootResponse = await axios.get(`${BACKEND_URL}/`);
    console.log('Root endpoint:', rootResponse.data.success ? 'PASS' : 'FAIL');
    
    // Test categories endpoint
    console.log('\n✓ Testing categories endpoint...');
    const categoriesResponse = await axios.get(`${BACKEND_URL}/api/categories`);
    console.log('Categories endpoint:', categoriesResponse.data.success ? 'PASS' : 'FAIL');
    
    console.log('\n✓ All API tests completed successfully!');
  } catch (error) {
    console.error('\n✗ API test failed:', error.message);
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    }
  }
};

testEndpoints();