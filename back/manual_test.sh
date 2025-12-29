#!/bin/bash

# Test script for DZ-RentIt API endpoints
echo "🔍 Testing DZ-RentIt API Endpoints..."

BASE_URL="http://localhost:5000"

echo ""
echo "1️⃣ Testing Health Check Endpoint..."
curl -X GET "$BASE_URL/health" -H "Content-Type: application/json"
echo -e "\n"

echo "2️⃣ Testing Signup Endpoint..."
curl -X POST "$BASE_URL/api/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "integration@test.com",
    "password": "SecurePassword123!",
    "firstName": "Integration",
    "lastName": "Test",
    "phoneNumber": "+1234567890"
  }'
echo -e "\n"

echo ""
echo "3️⃣ Testing Login with Unverified Account (should fail)..."
curl -X POST "$BASE_URL/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "integration@test.com",
    "password": "SecurePassword123!"
  }'
echo -e "\n"

echo ""
echo "4️⃣ Testing Resend Verification Code..."
curl -X POST "$BASE_URL/api/auth/resend-code" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "integration@test.com"
  }'
echo -e "\n"

echo ""
echo "5️⃣ Testing Invalid Login Credentials..."
curl -X POST "$BASE_URL/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "integration@test.com",
    "password": "WrongPassword123!"
  }'
echo -e "\n"

echo ""
echo "✅ All manual endpoint tests completed!"
