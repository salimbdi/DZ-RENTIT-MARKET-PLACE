# Fix Google OAuth "origin_mismatch" Error

## Problem
You're seeing the error: **"Error 400: origin_mismatch"** when trying to sign in with Google.

This happens because your JavaScript origin (the URL where your app runs) is not registered in Google Cloud Console.

## Solution

### Step 1: Find Your Application URL

Your frontend is running on one of these URLs:
- **Development**: `http://localhost:5173` (default Vite port)
- **Production**: Your deployed URL (e.g., `https://yourdomain.com`)

### Step 2: Register JavaScript Origins in Google Cloud Console

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project (or create one if needed)
3. Navigate to **APIs & Services** → **Credentials**
4. Find your OAuth 2.0 Client ID: `651968309792-877v29lhlfgcbn4o17j016h76f99i1je`
5. Click on it to edit
6. Under **Authorized JavaScript origins**, click **+ ADD URI** and add:
   - `http://localhost:5173` (for development)
   - `http://localhost:3000` (if using different port)
   - Your production URL if deployed (e.g., `https://yourdomain.com`)
7. Under **Authorized redirect URIs**, add:
   - `http://localhost:5173` (for development)
   - Your production URL if deployed
8. Click **SAVE**

### Step 3: Wait a Few Minutes

Google's changes can take 1-5 minutes to propagate. Wait a bit and try again.

### Step 4: Clear Browser Cache

Sometimes you need to clear your browser cache or use an incognito window to test.

## Quick Check: What Port Are You Using?

Run this command to check what port your frontend is using:
```bash
cd front
npm run dev
```

Look for the line that says something like:
```
➜  Local:   http://localhost:5173/
```

That's the URL you need to add to Google Cloud Console!

## Alternative: Use Environment Variable

Create a `.env` file in the `front` folder:

```env
VITE_GOOGLE_CLIENT_ID=your-client-id-here
```

Then make sure to add the correct origins in Google Cloud Console.

## Still Having Issues?

1. Make sure there are **no trailing slashes** in the URLs you add (use `http://localhost:5173` not `http://localhost:5173/`)
2. Make sure you're using **http** (not https) for localhost
3. Check that your Client ID matches exactly
4. Try using an incognito/private browser window

