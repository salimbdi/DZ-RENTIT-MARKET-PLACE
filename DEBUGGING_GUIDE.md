# Full-Stack Connection Debugging Guide

## Step 1: Verify Backend is Running

### Check if Backend Starts Correctly
```bash
cd back
npm install
npm run dev
```

You should see:
```
==================================================
🚀 DZ-RentIt Backend Server
📡 Running on: http://localhost:5000
🔌 Socket.IO enabled
🌍 Environment: development
✅ Database: Connected
==================================================
```

### Test Backend Health Endpoint with Curl
```bash
curl -X GET http://localhost:5000/health
```

**Expected Response:**
```json
{
  "success": true,
  "message": "DZ-RentIt API is running",
  "timestamp": "2024-01-XX..."
}
```

---

## Step 2: Verify Frontend is Running

### Start Frontend
```bash
cd front
npm install
npm run dev
```

You should see:
```
  VITE v5.X.X  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

---

## Step 3: Test API Endpoints with Postman

### Create Test Account (Database)
Run this in the `/back` directory:
```bash
node seed-test-account.js
```

### Import Postman Collection
1. Open Postman
2. Click "Import"
3. Select `postman-collection.json` (from `/back` folder)

### Test Flow in Postman

#### 1. Health Check (Should Always Work)
- **Method:** GET
- **URL:** `http://localhost:5000/health`
- **Expected:** 200 OK

#### 2. Login Endpoint (Test Connection)
- **Method:** POST
- **URL:** `http://localhost:5000/api/auth/login`
- **Headers:** 
  ```
  Content-Type: application/json
  ```
- **Body:**
  ```json
  {
    "email": "test@example.com",
    "password": "Test123456"
  }
  ```
- **Expected Response:** 200 OK with token
  ```json
  {
    "success": true,
    "message": "Login successful",
    "data": {
      "user": { ... },
      "token": "eyJhbGciOiJIUzI1NiIs..."
    }
  }
  ```

**If you get "Invalid email or password":**
- Check if test account exists: Delete `/back/database.sqlite`
- Run: `node seed-test-account.js`
- Verify data: Check `/back/database.sqlite` has `users` table with `test@example.com`

**If you get "Failed to fetch":**
- Check backend is running on port 5000
- Check CORS configuration in `/back/src/server.js`
- Check firewall isn't blocking port 5000

---

## Step 4: Test Login from Frontend

### Check Browser Console
1. Open browser DevTools (F12)
2. Go to "Console" tab
3. Try logging in

**You should see logs like:**
```
[API] Initialized with URL: http://localhost:5000/api
[API Request] {
  method: "POST",
  url: "http://localhost:5000/api/auth/login",
  hasToken: false,
  timestamp: "2024-01-XX..."
}
[API Response] {
  url: "http://localhost:5000/api/auth/login",
  status: 200,
  statusText: "OK",
  timestamp: "2024-01-XX..."
}
```

### Check Network Tab
1. Go to "Network" tab in DevTools
2. Try logging in
3. Look for the login request:
   - **Status:** Should be `200 OK`
   - **Type:** Should be `fetch`
   - **Response:** Should contain the token

**Common Issues:**
- **Status 0 (Network Error):** Backend not running or wrong URL
- **Status 401:** Invalid credentials
- **Status 403:** Email not verified
- **Status 500:** Server error - check backend console

---

## Step 5: Common Issues & Fixes

### Issue: "Failed to fetch"
**Causes:**
- Backend not running on port 5000
- Wrong API URL in `.env.local`
- CORS misconfigured
- Firewall blocking port

**Fix:**
```bash
# Check if port 5000 is in use
netstat -ano | findstr :5000  # Windows
lsof -i :5000                # Mac/Linux

# Update frontend .env.local
VITE_API_URL=http://localhost:5000/api

# Restart both frontend and backend
```

### Issue: "Invalid email or password"
**Causes:**
- Test account doesn't exist
- Wrong email/password
- Database not synced

**Fix:**
```bash
# Delete old database
rm /back/database.sqlite

# Create fresh test account
cd back
node seed-test-account.js

# Use credentials:
# Email: test@example.com
# Password: Test123456
```

### Issue: "Email not verified"
**Causes:**
- User logged in before email verification
- Verification code expired

**Fix:**
```bash
# Use test account (automatically verified)
Email: test@example.com
Password: Test123456

# Or verify manually via Postman:
POST /api/auth/verify-email
Body: { "email": "test@example.com", "code": "123456" }
```

---

## Step 6: Backend Routes Verification

All available routes:

### Authentication Routes
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/verify-email` - Verify email with code
- `POST /api/auth/resend-code` - Resend verification code
- `POST /api/auth/google` - Google OAuth login
- `GET /api/auth/profile` - Get user profile (requires token)

### Chat Routes
- `GET /api/chat/conversations` - Get user conversations
- `POST /api/chat/conversations` - Create/get conversation
- `GET /api/chat/conversations/:id/messages` - Get messages

### QR Routes
- `POST /api/qr/generate` - Generate QR code
- `GET /api/qr/:id` - Get QR details

---

## Step 7: Token Management

### How Tokens Work
1. User logs in → Backend creates JWT token
2. Frontend stores token in localStorage
3. Frontend sends token in `Authorization: Bearer <token>` header
4. Backend validates token for protected routes

### Check Stored Token
Open browser console and run:
```javascript
localStorage.getItem('token')
```

### Manually Test Protected Route
In Postman:
1. Copy token from login response
2. Go to `/api/auth/profile`
3. Set header: `Authorization: Bearer <paste-token-here>`
4. Send request

---

## Step 8: Database Verification

### Check if Database Exists
```bash
cd back
# Should see database.sqlite file
ls -la database.sqlite
```

### Check Database Structure
Use any SQLite viewer or command line:
```bash
sqlite3 database.sqlite
sqlite> SELECT * FROM users;
sqlite> .tables  # List all tables
```

---

## Checklist for Success

- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:5173
- [ ] `.env.local` file created in `/front`
- [ ] `.env` file created in `/back`
- [ ] `/back/database.sqlite` exists and has tables
- [ ] Test account created: `test@example.com` / `Test123456`
- [ ] Health endpoint returns 200 OK
- [ ] Login endpoint works in Postman
- [ ] Login works from frontend browser
- [ ] Token stored in localStorage
- [ ] Logged in user shown in dashboard

---

## Quick Start Commands

```bash
# Terminal 1 - Backend
cd back
npm install
node seed-test-account.js  # Create test account
npm run dev                # Start server

# Terminal 2 - Frontend  
cd front
npm install
npm run dev  # Start dev server

# Terminal 3 - (Optional) Postman testing
# Import postman-collection.json into Postman
# Test login endpoint
```

---

## Debug Mode

To enable detailed logging:

1. **Backend:** Already logs requests (see middleware)
2. **Frontend:** Console logs requests (see api.js)

Watch browser DevTools Console and Backend Console in parallel while testing login.
```

```json file="" isHidden
