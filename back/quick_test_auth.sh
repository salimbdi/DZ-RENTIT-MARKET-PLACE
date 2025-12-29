#!/bin/bash

# Quick Auth API Test Script for DZ-RentIt Backend
# Tests essential authentication endpoints

BASE_URL="http://localhost:5000"
API_BASE="${BASE_URL}/api/auth"

echo "=========================================="
echo "DZ-RentIt Quick Auth API Test"
echo "=========================================="

# Check if server is running
echo "Checking if server is running..."
if ! curl -s $BASE_URL/health > /dev/null 2>&1; then
    echo "❌ Server is not running at $BASE_URL"
    echo "Please start the backend server before running this script"
    exit 1
else
    echo "✅ Server is running"
fi

echo ""

# Test 1: Health Check
echo "1. Testing Health Check..."
curl -s -X GET $BASE_URL/health | jq .
echo ""

# Test 2: User Sign Up
echo "2. Testing User Registration..."
curl -s -X POST \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "testuser@example.com",
    "password": "SecurePassword123!",
    "phoneNumber": "+1234567890"
  }' \
  $API_BASE/signup | jq .
echo ""

# Test 3: User Login
echo "3. Testing User Login..."
curl -s -X POST \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@example.com",
    "password": "SecurePassword123!"
  }' \
  $API_BASE/login | jq .
echo ""

# Test 4: Get Profile (without token to test error)
echo "4. Testing Get Profile (should fail without token)..."
curl -s -X GET \
  -H "Content-Type: application/json" \
  $API_BASE/profile | jq .
echo ""

# Test 5: Resend Verification Code
echo "5. Testing Resend Verification Code..."
curl -s -X POST \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@example.com"
  }' \
  $API_BASE/resend-code | jq .
echo ""

echo "=========================================="
echo "Quick Auth API Test Complete!"
echo "=========================================="
