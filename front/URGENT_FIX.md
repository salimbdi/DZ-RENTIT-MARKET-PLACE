# 🚨 URGENT - Fix Google OAuth Error

## Your app is running on: `http://localhost:5173`

## Quick Fix (2 minutes):

1. **Go to**: https://console.cloud.google.com/apis/credentials

2. **Find**: Client ID `651968309792-877v29lhlfgcbn4o17j016h76f99i1je`
   - Click on it

3. **Add this EXACT URL** (copy-paste):
   ```
   http://localhost:5173
   ```
   - In "Authorized JavaScript origins" section
   - Click "+ ADD URI"
   - Paste: `http://localhost:5173`
   - Click SAVE

4. **Add the same URL** in "Authorized redirect URIs":
   - Click "+ ADD URI"  
   - Paste: `http://localhost:5173`
   - Click SAVE

5. **Wait 1-2 minutes**, then try again

## ⚠️ CRITICAL:
- Use port **5173** (Vite default port)
- Use `http://` (not `https://`)
- No trailing slash: `http://localhost:5173` (not `http://localhost:5173/`)
- **MUST click SAVE** after adding URLs

That's it! The error will disappear after you add `http://localhost:5173` to Google Cloud Console.

