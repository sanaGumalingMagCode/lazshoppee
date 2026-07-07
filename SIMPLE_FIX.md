# Simple Fix - Try This First

## The Issue
The browser might be caching the old JavaScript files that still have the auto-logout code.

## Quick Fix Steps

###1. **Stop Everything**
- Stop `ng serve` (Ctrl+C in terminal)
- Close all browser tabs with the app

### 2. **Run This Command**
```cmd
clear-and-rebuild.bat
```

Or manually:
```cmd
rd /s /q .angular
rd /s /q dist
ng build --configuration development
```

### 3. **Start Fresh**
```cmd
ng serve
```

### 4. **Open Browser in Incognito/Private Mode**
- Chrome: Ctrl+Shift+N
- Firefox: Ctrl+Shift+P
- Edge: Ctrl+Shift+N

This ensures no cached files are used.

### 5. **Test Checkout**
1. Go to http://localhost:4200
2. Login: `branber0@gmail.com` / `password123`
3. Add product to cart
4. Checkout
5. **Should stay logged in now**

## If Still Logs Out

Open browser console (F12) and take a screenshot of:
1. Console tab (any errors?)
2. Network tab (which requests are red/401?)
3. Application tab → Local Storage → http://localhost:4200 (is 'token' still there after checkout?)

Send me those screenshots and I can pinpoint the exact issue!

## Alternative: Manual Token Check

Add this to browser console BEFORE and AFTER checkout:
```javascript
console.log('Token:', localStorage.getItem('token'));
```

If token disappears after checkout, something is clearing it.
