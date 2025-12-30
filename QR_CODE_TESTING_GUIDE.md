# QR Code Return System - Complete Testing Guide

## 📋 Overview
This guide provides step-by-step instructions to test the complete QR Code return workflow, from rental request to return confirmation and admin verification.

---

## 🔐 **Step 1: Access Admin Dashboard**

### Method 1: Direct URL Access
1. Open your browser and navigate to:
   ```
   http://localhost:5173/admin
   ```
   (Replace `5173` with your frontend port if different)

### Method 2: Manual Navigation
1. Type the URL in your browser's address bar
2. You'll see the Admin Dashboard login page

### Admin Credentials
- **Password:** `salim123`
- Enter the password and click "login to dashboard"

### What You'll See:
- **Returned Products** table (shows all completed rentals)
- **Audit Logs** table (shows all system actions)
- **Registered Users** table (shows all users)

---

## 🧪 **Step 2: Complete QR Code Workflow Testing**

### **Test Scenario: Full Rental Lifecycle**

#### **Prerequisites:**
- Backend server running (usually `http://localhost:5000`)
- Frontend server running (usually `http://localhost:5173`)
- Two user accounts:
  - **Owner Account** (user who owns products)
  - **Renter Account** (user who rents products)

---

### **Phase 1: Create Rental Request (Renter)**

1. **Login as Renter:**
   - Go to `/login`
   - Login with renter credentials

2. **Browse Marketplace:**
   - Navigate to `/marketplace`
   - Find a product you want to rent

3. **Request Rental:**
   - Click on a product
   - Select rental dates (start date and end date)
   - Click "Request Rental" or "Rent Now"
   - ✅ **Expected:** Rental request created, notification sent to owner

---

### **Phase 2: Accept Rental Request (Owner)**

1. **Login as Owner:**
   - Go to `/login`
   - Login with owner credentials

2. **Go to Notifications:**
   - Navigate to `/dashboard/notifications`
   - Or click "Notifications" in the dashboard sidebar

3. **View Pending Request:**
   - You should see a notification with:
     - Product name
     - Renter name
     - Rental period (start → end dates)
     - Request date
   - Two buttons: **Accept** (green) and **Reject** (red)

4. **Click "Accept" Button:**
   - ✅ **Expected Behavior:**
     - Button shows "Processing..." with loading spinner
     - Success message appears: "Rental request accepted successfully! QR code has been generated."
     - **QR Code Modal opens automatically** showing:
       - QR Code image
       - Instructions: "Show this QR Code to the renter when they return the item"
     - Notification disappears from pending list
     - Rental status changes to "ACTIVE"

5. **Verify QR Code Generation:**
   - Check the QR Code modal displays correctly
   - Note: You can close the modal and view QR code later in "Rental Requests" section

6. **Check Rental Requests Section:**
   - Navigate to `/dashboard/rental-requests`
   - Find the accepted rental in "Ongoing Rentals"
   - Click "View QR Code" button
   - ✅ **Expected:** QR Code modal opens with the same QR code

---

### **Phase 3: Test Reject Functionality (Optional)**

1. **As Owner, go to Notifications**
2. **Find a PENDING rental request**
3. **Click "Reject" Button:**
   - ✅ **Expected:**
     - Confirmation dialog: "Are you sure you want to reject this request?"
     - Click "OK"
     - Button shows "Processing..."
     - Success message: "Rental request rejected successfully"
     - Notification removed from list
     - Rental status changes to "CANCELLED"
     - Calendar dates become available again

---

### **Phase 4: Return Item via QR Code (Renter)**

**Important:** This step requires the rental end date to have passed or be today.

1. **Login as Renter:**
   - Go to `/login`
   - Login with renter credentials

2. **Go to My Rentals:**
   - Navigate to `/dashboard/my-rentals`
   - Find the ACTIVE rental

3. **Check Return Availability:**
   - ✅ **Expected:** "Return Item" button appears only if:
     - Rental status is "ACTIVE"
     - Current date >= rental end date
   - If end date hasn't passed, you'll see: "Return available after [date]"

4. **Click "Return Item" Button:**
   - ✅ **Expected:**
     - QR Scanner modal opens
     - Camera access requested (allow if prompted)
     - Scanner shows camera view with scanning area

5. **Scan Owner's QR Code:**
   - **As Owner:** Open the app, go to "Rental Requests", click "View QR Code"
   - **As Renter:** Point your camera/phone at the owner's QR code
   - ✅ **Expected:**
     - Scanner detects QR code
     - Scanner closes automatically
     - Success message: "Return confirmed! Thank you for returning the item."
     - Rental status changes to "COMPLETED"
     - "Return Item" button disappears

---

### **Phase 5: Verify in Admin Dashboard**

1. **Access Admin Dashboard:**
   - Go to `/admin`
   - Enter password: `salim123`

2. **Check "Returned Products" Table:**
   - ✅ **Expected to see:**
     - Product name
     - Renter name
     - Owner name
     - **Return Method:** "QR Code scan" (highlighted in blue)
     - **Return Date & Time:** Exact timestamp
     - **QR Confirmed:** ✓ Yes (green badge)
     - **Status:** COMPLETED

3. **Check "Audit Logs" Table:**
   - Scroll to find action: `RETURN_PRODUCT_VIA_QR`
   - ✅ **Expected to see:**
     - User who returned (renter name)
     - Action: `RETURN_PRODUCT_VIA_QR`
     - **Return Details:**
       - Method: QR Code scan
       - Renter name
       - Owner name
       - ✓ QR Code Confirmed
     - Date and time of return

---

## ✅ **Verification Checklist**

### **Backend Verification:**
- [ ] QR Code generated when owner accepts (check `rentals` table: `qr_code_data` field)
- [ ] QR token stored in `qr_codes` table
- [ ] Rental status updated to "ACTIVE" after acceptance
- [ ] Rental status updated to "COMPLETED" after return
- [ ] `qr_code_used` set to `true` after return
- [ ] `return_time` timestamp recorded
- [ ] Calendar days updated to "available" after return
- [ ] Product status updated to "available"
- [ ] Audit log created with return details

### **Frontend Verification:**
- [ ] Accept button shows loading state
- [ ] QR Code modal appears after acceptance
- [ ] Reject button works with confirmation
- [ ] Return button appears only for eligible rentals
- [ ] QR Scanner opens and scans correctly
- [ ] Success messages display properly
- [ ] Admin dashboard shows all return details

### **Security Verification:**
- [ ] Only owner can view QR code for their rentals
- [ ] Only renter can return their own rentals
- [ ] QR code can only be used once
- [ ] QR token expires after grace period
- [ ] Return only allowed after rental end date

---

## 🐛 **Troubleshooting**

### **QR Code Not Generating:**
- Check backend console for errors
- Verify JWT_SECRET is set in backend `.env`
- Check `qrcode` package is installed: `npm list qrcode`

### **QR Scanner Not Working:**
- Ensure camera permissions are granted
- Check browser supports camera access (HTTPS required in production)
- Try different browser (Chrome recommended)
- Check `html5-qrcode` package is installed

### **Return Button Not Appearing:**
- Verify rental status is "ACTIVE"
- Check current date >= rental end date
- Check browser console for errors

### **Admin Dashboard Not Loading:**
- Verify password is correct: `salim123`
- Check backend is running
- Check network tab for API errors
- Verify admin routes are registered

### **Calendar Not Updating:**
- Check backend logs for calendar update errors
- Verify `calendar_days` table exists
- Check rental_id matches in calendar_days

---

## 📊 **Database Queries for Verification**

### Check QR Code Generation:
```sql
SELECT id, rental_status, qr_code_data, qr_code_used, return_time
FROM rentals
WHERE rental_status = 'ACTIVE';
```

### Check QR Codes Table:
```sql
SELECT * FROM qr_codes
WHERE rental_status = 'ACTIVE';
```

### Check Returned Rentals:
```sql
SELECT r.*, p.title as product_name
FROM rentals r
JOIN products p ON r.product_id = p.product_id
WHERE r.rental_status = 'COMPLETED'
AND r.return_time IS NOT NULL
ORDER BY r.return_time DESC;
```

### Check Audit Logs:
```sql
SELECT * FROM audit_logs
WHERE action = 'RETURN_PRODUCT_VIA_QR'
ORDER BY created_at DESC;
```

---

## 🎯 **Quick Test Script**

### Minimal Test Flow (5 minutes):
1. **Renter:** Create rental request
2. **Owner:** Accept request → Verify QR code appears
3. **Owner:** View QR code in "Rental Requests"
4. **Renter:** Wait for end date → Click "Return Item" → Scan QR code
5. **Admin:** Check `/admin` → Verify return details

---

## 📝 **Notes**

- **QR Code Expiration:** QR codes expire 7 days after rental end date
- **One-Time Use:** Each QR code can only be used once
- **Status Values:** PENDING → ACTIVE → COMPLETED (or CANCELLED)
- **Calendar Updates:** Future dates become "available", past dates marked "COMPLETED"
- **Notifications:** Both owner and renter receive notifications at each step

---

## 🔗 **Useful URLs**

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`
- Admin Dashboard: `http://localhost:5173/admin`
- Dashboard: `http://localhost:5173/dashboard`
- Notifications: `http://localhost:5173/dashboard/notifications`
- My Rentals: `http://localhost:5173/dashboard/my-rentals`
- Rental Requests: `http://localhost:5173/dashboard/rental-requests`

---

**Happy Testing! 🚀**

