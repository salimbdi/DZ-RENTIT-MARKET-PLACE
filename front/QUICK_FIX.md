# 🚀 Quick Fix for Google OAuth Error

## The Problem
**Error 400: origin_mismatch** - Your app's URL is not registered in Google Cloud Console.

## ⚡ Quick Solution (5 minutes)

### Step 1: Find Your App URL
Your app is probably running on: **`http://localhost:5173`**

To confirm, run:
```bash
cd front
npm run dev
```
Look for the "Local:" line in the output.

### Step 2: Add URL to Google Cloud Console

1. **Go to**: https://console.cloud.google.com/apis/credentials
2. **Find** your OAuth client: `651968309792-877v29lhlfgcbn4o17j016h76f99i1je`
3. **Click** on it to edit
4. **Scroll down** to "Authorized JavaScript origins"
5. **Click** "+ ADD URI"
6. **Add**: `http://localhost:5173` (or whatever port you're using)
7. **Click** "SAVE"

### Step 3: Wait & Test
- Wait 1-2 minutes for changes to take effect
- Refresh your browser
- Try Google login again

## 📋 Common Ports to Add

Add ALL of these if you're not sure which one you're using:
- `http://localhost:5173` (Vite default)
- `http://localhost:3000` (React default)
- `http://localhost:5174` (if 5173 is busy)

## ✅ Checklist

- [ ] Added `http://localhost:5173` to Authorized JavaScript origins
- [ ] Clicked SAVE in Google Cloud Console
- [ ] Waited 1-2 minutes
- [ ] Refreshed browser
- [ ] Tried login again

## 🆘 Still Not Working?

1. **Check the exact port**: Look at your terminal when running `npm run dev`
2. **Clear browser cache**: Ctrl+Shift+Delete or use Incognito mode
3. **Check for typos**: No trailing slashes, use `http://` not `https://` for localhost
4. **Verify Client ID**: Make sure it matches exactly in your code

## 📸 Visual Guide

In Google Cloud Console, you should see:
```
Authorized JavaScript origins
┌─────────────────────────────┐
│ http://localhost:5173        │  ← Add this
└─────────────────────────────┘
```

That's it! 🎉

