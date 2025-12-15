# DZ-RentIt Backend

Backend API for DZ-RentIt - Marketplace de Location

## Database Migration: SQLite to Supabase PostgreSQL

This project has been migrated from SQLite to Supabase PostgreSQL for improved scalability and cloud capabilities.

### Setup Instructions

1. **Configure Supabase Connection:**
   - Update your `.env` file with the correct Supabase connection details
   - Get the connection string from your Supabase Dashboard → Project Settings → Database → Connection String

2. **Initialize the Database:**
   ```bash
   # Install dependencies
   npm install
   
   # Initialize Supabase tables
   npm run init-db
   # OR run directly:
   node scripts/init-supabase-db.js
   ```

3. **Run the Application:**
   ```bash
   npm run dev
   ```

### Environment Variables

Make sure your `.env` file includes:

```env
# Supabase Configuration
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
DATABASE_URL=postgresql://postgres:your-password@db.your-project-ref.supabase.co:5432/postgres

# PostgreSQL Configuration (same as in DATABASE_URL)
DB_HOST=db.your-project-ref.supabase.co
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your-password
DB_NAME=postgres

# Application Configuration
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# JWT Configuration
JWT_SECRET=your-jwt-secret
JWT_EXPIRES_IN=7d

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your@email.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=your@email.com
VERIFICATION_CODE_EXPIRY=15
```

### Verification

After setup, you can verify that users are being saved to Supabase by running:
```bash
node scripts/init-supabase-db.js
```

This will show you the current count of users and verification codes in your Supabase database.