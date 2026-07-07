# Testing Cart After Fix

## Current Issue

You're seeing "Your cart is empty" even after the fix. Let's diagnose:

## Quick Diagnostic Steps

### 1. Check if You're Logged In

Open browser console (F12) and run:
```javascript
localStorage.getItem('token')
```

**Should show:** A long JWT token string  
**If null:** You need to login again

### 2. Check Cart API

In browser console, run:
```javascript
fetch('http://localhost:3002/cart', {
  headers: {
    'Authorization': 'Bearer ' + localStorage.getItem('token')
  }
})
.then(r => r.json())
.then(d => console.log('Cart items:', d))
.catch(e => console.error('Cart error:', e))
```

**Expected:** `Cart items: []` (empty array)  
**If error:** Shows the specific issue

### 3. Add Item to Cart

First, go to the products page and try adding an item.

Watch the Network tab (F12 → Network):
- Should see POST to `/api/cart`
- Should have Authorization header
- Should return 201 Created

### 4. Check Backend Logs

In your backend terminal, you should see:
```
[TIME] POST /cart
```

If you see 401 or 403, authentication is failing.

## Common Issues

### Issue: Token Expired or Invalid

**Symptom:** 401 errors in console  
**Solution:**
1. Logout (click Logout button)
2. Login again
3. Try adding to cart

### Issue: Not Logged In

**Symptom:** No token in localStorage  
**Solution:**
1. Go to `/auth/login`
2. Login with your customer account
3. Return to products and add to cart

### Issue: Backend Not Running

**Symptom:** Network errors, "Connection refused"  
**Solution:**
```bash
cd backend
npm start
```

### Issue: Wrong API URL

**Symptom:** 404 errors  
**Check:** Network tab should show:
- POST to `http://localhost:4200/api/cart`
- Which proxies to `http://localhost:3002/cart`

## Step-by-Step Test

### 1. Start Fresh

```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend (in root)
npm start
```

### 2. Clear Browser Data

- Press Ctrl+Shift+Delete
- Clear cookies and cache
- OR use Incognito mode

### 3. Register/Login

1. Go to: http://localhost:4200/auth/login
2. Login as customer (or register new account)
3. Verify login: should redirect to customer dashboard

### 4. Add to Cart

1. Go to: http://localhost:4200/products
2. Click "Add to Cart" on any product
3. Watch console for:
   ```
   Adding to cart: {number: 1, name: "...", price: 100, ...}
   Added to cart: {_id: "...", user: "...", ...}
   ```

### 5. View Cart

1. Navigate to: http://localhost:4200/cart
2. Should see your items
3. Console should show:
   ```
   Fetching cart items from: /api/cart
   Cart items loaded: [{...}]
   ```

## Manual Test via Postman/cURL

If you want to test the API directly:

### 1. Login to Get Token

```bash
curl -X POST http://localhost:3002/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"customer@example.com\",\"password\":\"password123\"}"
```

Copy the `token` from response.

### 2. Add to Cart

```bash
curl -X POST http://localhost:3002/cart \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d "{\"number\":1,\"name\":\"Test Product\",\"price\":100,\"imageURL\":\"Product_01.jpg\"}"
```

### 3. Get Cart Items

```bash
curl -X GET http://localhost:3002/cart \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## What to Look For

### In Browser Console (F12)
```
✅ Adding to cart: {...}
✅ Added to cart: {...}
✅ Fetching cart items from: /api/cart
✅ Cart items loaded: [...]
```

### In Backend Console
```
✅ [TIME] POST /cart
✅ [TIME] GET /cart
```

### In Network Tab (F12)
```
✅ POST /api/cart - Status: 201
✅ GET /api/cart - Status: 200
✅ Authorization header present
```

## If Still Not Working

### Check These Files Were Updated

1. `backend/models/Cart.js` - Has `user` field
2. `backend/routes/cart.js` - Has `authenticateToken` middleware
3. `src/app/auth/auth.interceptor.ts` - Has error handling
4. `src/app/auth/auth.service.ts` - Better error handling

### Verify Migration Ran

```bash
cd backend
node migrate-cart.js
```

Should show: "✅ Migration completed successfully!"

### Nuclear Option (Reset Everything)

```bash
# Stop all servers

# Drop cart collection
cd backend
node migrate-cart.js

# Clear browser completely
# Ctrl+Shift+Delete → Everything

# Restart servers
cd backend && npm start     # Terminal 1
npm start                   # Terminal 2 (root)

# Register brand new customer account
# Try adding to cart
```

## Expected End Result

After adding a product to cart:
1. ✅ Stay logged in
2. ✅ See success message
3. ✅ Navigate to cart
4. ✅ See your items
5. ✅ See correct total
6. ✅ Can remove items
7. ✅ Can checkout

---

**Next:** Try adding an item to cart and check the browser console for errors.
