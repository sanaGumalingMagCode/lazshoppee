# Debug: Login Stuck on "Signing in..."

## Problem
Login button stuck showing "Signing in..." and never completes.

## Possible Causes

### 1. Backend Not Running
**Check**: Is backend server running?
```cmd
# In backend terminal, you should see:
Server running on port 3002
MongoDB connected successfully
```

**Fix**: Start backend
```cmd
cd backend
node server.js
```

### 2. Backend API Not Responding
**Check Browser Console** (F12 → Console tab):
- Look for errors like:
  - "Failed to fetch"
  - "ERR_CONNECTION_REFUSED"
  - "504 Gateway Timeout"

**Check Browser Network Tab** (F12 → Network tab):
- Look for POST request to `/api/auth/login`
- Is it RED (failed)?
- What's the status code?
- Click on it to see response

### 3. Login API Error
**Check Backend Terminal** for errors when you click login:
```
POST /api/auth/login
Error: ...
```

### 4. NgRx Effect Not Dispatching Success/Failure
**Add this to browser console** to monitor actions:
```javascript
// This will log all NgRx actions
window.ng = window.ng || {};
```

Then check Redux DevTools (if installed) to see if actions are dispatched.

## Quick Diagnostic Steps

### Step 1: Check Backend
```cmd
# Is this running?
cd backend
node server.js

# Should show:
# Server running on port 3002
```

### Step 2: Check Browser Console
Open DevTools (F12):
1. Go to Console tab
2. Try to login
3. Look for any RED errors
4. Copy/paste what you see

### Step 3: Check Network Tab
1. Open DevTools (F12) → Network tab
2. Try to login
3. Look for `/api/auth/login` request
4. Is it:
   - Pending? (Backend not responding)
   - Red/Failed? (Backend error)
   - 200 OK? (Should work, something else wrong)

### Step 4: Check Backend Logs
Look at backend terminal when you click login.
Should see:
```
POST /api/auth/login 200
```

If you see ERROR or 400/500, there's a backend issue.

## Common Fixes

### Fix 1: Restart Backend
```cmd
# Stop backend (Ctrl+C)
cd backend
node server.js
```

### Fix 2: Check MongoDB
```cmd
# Is MongoDB running?
# You should see mongod.exe in Task Manager
```

### Fix 3: Clear Browser & Rebuild
```cmd
clear-and-rebuild.bat
```

Then hard refresh browser (Ctrl+Shift+R)

### Fix 4: Check Environment
File: `src/environments/environment.ts`
```typescript
export const environment = {
  production: false,
  apiUrl: '' // Should be EMPTY (uses proxy)
};
```

File: `proxy.conf.json` (root folder)
```json
{
  "/api": {
    "target": "http://localhost:3002",
    "secure": false,
    "changeOrigin": true
  }
}
```

## What to Report

Please tell me:

1. **Is backend running?** (Yes/No)
   ```
   cd backend
   node server.js
   ```

2. **Browser console errors?** (copy/paste)
   Open F12 → Console tab

3. **Network tab status?** 
   - What's the status of `/api/auth/login`?
   - Pending? Failed? 200?

4. **Backend terminal output?**
   - Any errors when you click login?

This will help me identify the exact issue!
