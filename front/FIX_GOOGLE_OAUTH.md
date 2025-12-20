# 🔧 Fix Google OAuth "origin_mismatch" Error

## Current Configuration
- **Client ID**: `651968309792-877v29lhlfgcbn4o17j016h76f99i1je.apps.googleusercontent.com`
- **Frontend URL**: `http://localhost:5173` (Vite default port - now configured to always use 5173)

## ✅ Step-by-Step Fix

### 1. Open Google Cloud Console
👉 **Go to**: https://console.cloud.google.com/apis/credentials

### 2. Find Your OAuth Client
- Look for the Client ID: `651968309792-877v29lhlfgcbn4o17j016h76f99i1je`
- Click on it to **EDIT**

### 3. Add Authorized JavaScript Origins
Scroll down to **"Authorized JavaScript origins"** section:

1. Click **"+ ADD URI"** button
2. Add these URLs (one at a time):
   ```
   http://localhost:5173  ⚠️ THIS IS YOUR PORT!
   http://localhost:3000  (backup)
   ```
3. **Important**: 
   - Use `http://` (not `https://`) for localhost
   - No trailing slash (use `http://localhost:5173` not `http://localhost:5173/`)
   - Add all ports you might use

### 4. Add Authorized Redirect URIs (if needed)
Scroll to **"Authorized redirect URIs"**:

1. Click **"+ ADD URI"**
2. Add:
   ```
   http://localhost:5173  ⚠️ THIS IS YOUR PORT!
   ```

### 5. Save Changes
- Click **"SAVE"** at the bottom
- Wait **1-5 minutes** for changes to propagate

### 6. Test
1. Clear your browser cache (Ctrl+Shift+Delete)
2. Or use **Incognito/Private mode**
3. Try Google login again

## 🎯 Quick Copy-Paste URLs

Copy these and add them one by one in Google Cloud Console:

**Authorized JavaScript origins:**
```
http://localhost:5173  ⚠️ ADD THIS ONE!
```

**Authorized redirect URIs:**
```
http://localhost:5173  ⚠️ ADD THIS ONE!
```

## 🔍 Verify Your Port

To check what port your app is actually using:

```bash
cd front
npm run dev
```

Look for output like:
```
➜  Local:   http://localhost:5173/
```

That's the URL you need to add!

## ⚠️ Common Mistakes

❌ **Wrong**: `https://localhost:5173` (don't use https for localhost)  
✅ **Correct**: `http://localhost:5173`

❌ **Wrong**: `http://localhost:5173/` (no trailing slash)  
✅ **Correct**: `http://localhost:5173`

❌ **Wrong**: Forgetting to click SAVE  
✅ **Correct**: Always click SAVE after adding URLs

## 🆘 Still Having Issues?

1. **Double-check the Client ID** matches exactly
2. **Wait longer** (up to 5 minutes for Google to update)
3. **Try incognito mode** to bypass cache
4. **Check browser console** for more detailed errors
5. **Verify the port** your app is actually running on

## 📞 Need More Help?

The error message should disappear once you add the correct JavaScript origin to Google Cloud Console. The most common issue is simply forgetting to add `http://localhost:5173` to the authorized origins list.

