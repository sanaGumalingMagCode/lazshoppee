# Debug Checkout Logout Issue

## Steps to Debug

### 1. Clear Browser Cache & Rebuild
The browser might be using old cached JavaScript files.

```bash
# Stop ng serve if running (Ctrl+C)

# Clear Angular build cache
rm -rf .angular
rm -rf dist

# Rebuild
ng build --configuration development

# Start fresh
ng serve
```

### 2. Hard Refresh Browser
After starting `ng serve`:
- Press `Ctrl + Shift + R` (Windows/Linux)
- Or `Cmd + Shift + R` (Mac)
- Or open DevTools (F12) → Right-click refresh button → "Empty Cache and Hard Reload"

### 3. Check Browser Console
Open DevTools (F12) and watch console when you checkout:

Look for:
```
401 Unauthorized on: <URL>
Error message: <message>
```

Tell me:
- Which URL shows 401?
- What is the error message?
- Do you see "dispatching logout" or just the 401 log?

### 4. Check Network Tab
Open DevTools (F12) → Network tab:
1. Place order
2. Look for RED requests (failed)
3. Click on them to see:
   - Request URL
   - Request Headers (is Authorization: Bearer token present?)
   - Response (what error message?)

### 5. Check Token in LocalStorage
Open DevTools (F12) → Console tab:
```javascript
// Check if token exists
localStorage.getItem('token')

// Should show a long string like: "eyJhbGciOiJIUzI1NiIs..."
// If null or undefined, token was cleared
```

Do this:
- BEFORE checkout (should have token)
- AFTER checkout (check if token still there)

### 6. Check Backend Logs
In your backend terminal, watch for:
```
POST /api/checkout
401 Unauthorized
```

Look for which route is failing.

## Possible Issues

### Issue 1: Old Cached Files
**Solution**: Clear cache and hard refresh (steps 1-2 above)

### Issue 2: Backend Rejecting Token
**Check backend console for**:
```
Invalid token
Token expired
Authentication required
```

### Issue 3: Token Not Being Sent
**Check Network tab** → Request Headers:
```
Authorization: Bearer <token>
```

If missing, interceptor isn't adding it.

### Issue 4: Something Else Calling Logout
**Check console for**:
```
"dispatching logout"
```

If you see this, something is still triggering logout.

## What to Report Back

Please tell me:

1. **Did you rebuild and hard refresh?** (Yes/No)

2. **Browser console output** when you checkout (copy/paste)

3. **Which API call returns 401?** (from Network tab)

4. **Is token in localStorage after checkout?**
   ```javascript
   localStorage.getItem('token')
   ```

5. **Backend console output** (any errors?)

This will help me pinpoint exactly where the logout is coming from!
