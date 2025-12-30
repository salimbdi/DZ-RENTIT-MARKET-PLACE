# Google OAuth Configuration Fix

## Error: "The given origin is not allowed for the given client ID"

This error occurs because your frontend URL is not authorized in Google Cloud Console.

## Solution

### Step 1: Go to Google Cloud Console
1. Visit: https://console.cloud.google.com/
2. Select your project (or create one if needed)

### Step 2: Navigate to OAuth 2.0 Client IDs
1. Go to **APIs & Services** → **Credentials**
2. Find your OAuth 2.0 Client ID: `651968309792-877v29lhlfgcbn4o17j016h76f99i1je`
3. Click on it to edit

### Step 3: Add Authorized JavaScript Origins
In the **Authorized JavaScript origins** section, add:
```
http://localhost:5173
```

**For production**, also add your production URL:
```
https://yourdomain.com
```

### Step 4: Add Authorized Redirect URIs
In the **Authorized redirect URIs** section, add:
```
http://localhost:5173
```

**For production**, also add:
```
https://yourdomain.com
```

### Step 5: Save Changes
Click **Save** and wait a few minutes for changes to propagate.

### Step 6: Test
Restart your frontend server and try Google OAuth again.

## Important Notes

- Changes may take 5-10 minutes to propagate
- Make sure you're using the correct Client ID in your `.env` file
- The Client ID should match: `651968309792-877v29lhlfgcbn4o17j016h76f99i1je`
- For local development, always use `http://localhost:5173` (not `https`)

## Troubleshooting

If the error persists:
1. Clear browser cache and cookies
2. Wait 10-15 minutes for Google's changes to propagate
3. Verify the Client ID in your `.env` matches the one in Google Console
4. Check browser console for any additional error messages

