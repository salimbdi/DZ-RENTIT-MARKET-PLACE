# Quick Test Reference - QR Code System

## 🚀 Quick Start

### Access Admin Dashboard
```
URL: http://localhost:5173/admin
Password: salim123
```

### Key URLs
- **Admin Dashboard:** `/admin`
- **Notifications:** `/dashboard/notifications`
- **My Rentals (Renter):** `/dashboard/my-rentals`
- **Rental Requests (Owner):** `/dashboard/rental-requests`

---

## ✅ Accept/Reject Buttons - Already Implemented!

The `DashboardNotifications.tsx` component **already has**:
- ✅ Accept button (green) with loading state
- ✅ Reject button (red) with loading state
- ✅ Rental request details display
- ✅ QR Code modal on accept
- ✅ Success/error messages
- ✅ Automatic notification removal

**Location:** `front/src/Components/dashboard/DashboardNotifications.tsx`

---

## 🧪 5-Minute Test Flow

### 1. Owner Accepts Request
1. Login as owner → `/dashboard/notifications`
2. Find PENDING rental request
3. Click **Accept** (green button)
4. ✅ QR Code modal opens automatically
5. ✅ Request removed from list

### 2. Renter Returns Item
1. Login as renter → `/dashboard/my-rentals`
2. Find ACTIVE rental (after end date)
3. Click **Return Item** button
4. Scan owner's QR code
5. ✅ Return confirmed

### 3. Admin Verifies
1. Go to `/admin` → Password: `salim123`
2. Check "Returned Products" table
3. ✅ See return method: "QR Code scan"
4. ✅ See QR confirmed: ✓ Yes

---

## 📋 What to Check

### In Notifications Dashboard:
- [ ] PENDING requests show Accept/Reject buttons
- [ ] Accept button shows loading spinner
- [ ] QR Code modal appears after accept
- [ ] Success message displays
- [ ] Request disappears after accept/reject

### In Admin Dashboard:
- [ ] Return method shows "QR Code scan"
- [ ] Return date/time is recorded
- [ ] Renter and owner names displayed
- [ ] QR confirmed shows ✓ Yes
- [ ] Audit logs show RETURN_PRODUCT_VIA_QR action

---

## 🔍 Database Verification

### Check QR Code Generated:
```sql
SELECT id, rental_status, qr_code_data, qr_code_used 
FROM rentals 
WHERE rental_status = 'ACTIVE';
```

### Check Return Recorded:
```sql
SELECT * FROM rentals 
WHERE rental_status = 'COMPLETED' 
AND return_time IS NOT NULL;
```

### Check Audit Log:
```sql
SELECT * FROM audit_logs 
WHERE action = 'RETURN_PRODUCT_VIA_QR';
```

---

## ⚠️ Common Issues

| Issue | Solution |
|-------|----------|
| QR Code not generating | Check JWT_SECRET in backend .env |
| Scanner not working | Grant camera permissions |
| Return button missing | Check rental end date has passed |
| Admin dashboard error | Verify password: `salim123` |

---

**Full testing guide:** See `QR_CODE_TESTING_GUIDE.md`

