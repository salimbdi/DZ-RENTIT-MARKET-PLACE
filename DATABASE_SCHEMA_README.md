# DZ-RentIt Database Schema Documentation

## Overview
This database schema is designed for DZ-RentIt, a peer-to-peer rental marketplace that enables individuals to monetize objects they rarely use (DIY tools, camping gear, cameras, sports equipment, etc.).

## Architecture Decisions

### 1. Availability Calendar System
**Decision**: Implemented a dedicated `availability_calendar` table approach (Option B) rather than calculating availability in real-time from reservations.

**Justification**:
- **Performance**: Allows quick availability checks without complex JOINs with reservations table
- **Complexity**: More complex to maintain (needs updates when reservations change) but significantly faster queries
- **Scalability**: Better for high-traffic applications with many concurrent users checking availability
- **Business Logic**: Perfectly supports the requirement for different statuses per day (Available, Pending approval, Reserved, Blocked by owner)

### 2. Pricing System
**Implemented Features**:
- `daily_price`: Base price per day set by the owner
- `weekend_price`: Optional different price for weekends
- `base_price` in reservations: Stores the calculated base price before discount
- `total_price` in reservations: Final price after applying decaying discounts
- `discount_percentage`: Records the applied discount percentage for transparency

**Decaying Pricing Implementation**:
- 10% discount for rentals from 7 to 29 days
- 20% discount for rentals of 30+ days
- The calculation happens when creating a reservation and stored in the `total_price` field

### 3. Concurrency and Race Condition Prevention
**Mechanism**: Database-level constraints and transactions
- Database constraints prevent overlapping reservations
- Availability calendar is updated using atomic transactions
- The `UNIQUE(item_id, date)` constraint on the availability calendar prevents double-booking
- All reservation creation operations happen within database transactions

## Database Tables Description

### Core Tables
- `users`: User accounts and profile information
- `categories`: Hierarchical category system with parent-child relationships
- `items`: Rental items with pricing, location, and availability information
- `reservations`: Rental booking system with approval workflow
- `availability_calendar`: Day-by-day availability status for each item

### Support Tables
- `item_photos`: Photo gallery for each rental item
- `messages`: Communication between renters and owners
- `notifications`: Push notifications for important events
- `reviews`: Bidirectional rating system
- `verification_codes`: Email verification tokens
- `activity_logs`: Audit trail of user activities
- `reports`: Moderation and reporting system
- `platform_stats`: Business metrics and statistics

## Key Business Logic Implemented

### 1. Reservation Workflow
1. Renter submits request with start/end dates
2. System checks availability using `availability_calendar`
3. Status starts as "pending"
4. Owner receives notification and approves/rejects
5. On approval, calendar is updated with "reserved" status
6. Automatic cancellation after 48 hours if not responded to

### 2. Availability Management
Each item has a row in `availability_calendar` for each day with status:
- `available`: Free for booking
- `pending_approval`: Request made but not yet approved
- `reserved`: Confirmed booking
- `blocked_by_owner`: Owner blocked the date for personal use

### 3. Category Hierarchy
Categories support unlimited nesting through self-referential `parent_id` relationship:
- Parent/child relationships maintained with foreign key
- Efficient querying with indexed parent_id
- Flexible structure for organizing rental items

## How to Deploy to Supabase

### Option 1: SQL File Method (Recommended)
1. Log into your Supabase dashboard
2. Navigate to `Database` → `SQL Editor`
3. Copy the contents of `init.sql` file
4. Paste into the SQL editor
5. Click "RUN" to execute the script

### Option 2: Command Line Method
If you have the Supabase CLI installed:
```bash
# Connect to your Supabase project
supabase link --project-ref your-project-reference

# Push the schema
supabase db push
```

## Data Import Scripts

For importing external data (like categories from CSV):
Create a script to read your CSV file and insert data into the `categories` table respecting the parent-child relationships.

Example Node.js script concept:
```javascript
// Read CSV file
const csvData = readCSV('categories.csv');
csvData.forEach(row => {
  // Check if parent category exists
  // Insert into categories table with correct parent_id
});
```

## Monitoring and Debugging

### Diagnose Availability Issues
If an item shows as unavailable when it shouldn't be:
```sql
SELECT ac.date, ac.status, r.id, r.status
FROM availability_calendar ac
LEFT JOIN reservations r ON ac.reservation_id = r.id
WHERE ac.item_id = 'your-item-id'
ORDER BY ac.date;
```

This query shows calendar status along with associated reservations to debug conflicts.

### Check for Race Conditions
Monitor for duplicate bookings with:
```sql
SELECT item_id, start_date, end_date, COUNT(*) as attempts
FROM reservations
GROUP BY item_id, start_date, end_date
HAVING COUNT(*) > 1;
```

## Security Considerations
- All relationships enforce referential integrity with foreign key constraints
- User deletion handles cascading appropriately (items deleted when user is deleted)
- Sensitive data like passwords are stored securely (though encryption should be handled at the application layer)
- IP addresses tracked in activity logs for security monitoring

## Performance Optimization
- Strategic indexing on frequently queried columns
- Efficient date range queries for availability checks
- Optimized foreign key relationships for join performance
- UUID primary keys for distributed systems compatibility

This schema satisfies all MVP requirements and advanced features while maintaining database integrity and performance standards.