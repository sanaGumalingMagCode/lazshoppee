# 🚀 Lazshoppee Quick Start Guide

## ✅ Login System is Ready!

### 📍 How to Access Login/Register

1. **Start your servers** (if not running):
   ```cmd
   Double-click: c:\e-commerce\start-all.bat
   ```

2. **Open browser**: `http://localhost:4200`

3. **Click "Login" or "Sign Up"** in the top-right corner of the header

   OR go directly to:
   - Login: `http://localhost:4200/auth/login`
   - Register: `http://localhost:4200/auth/register`

---

## 👤 Create Your First Accounts

### 1. Register as Admin
```
Email: admin@lazshoppee.com
Password: admin123
First Name: Admin
Last Name: User
Role: Customer (then manually change in database)
```

**To make admin:**
```cmd
# Open MongoDB Compass
# Go to: ecommerce > users collection
# Find the user and change role: "customer" to "admin"
```

### 2. Register as Store Owner
```
Email: owner@store.com
Password: owner123
First Name: Store
Last Name: Owner
Role: Store Owner (select from dropdown)
```

### 3. Register as Customer
```
Email: customer@email.com
Password: customer123
First Name: John
Last Name: Doe
Role: Customer (select from dropdown)
```

---

## 🎯 Test the System

### After Login, You'll Be Redirected:
- **Admin** → `/admin/dashboard` (not yet built UI)
- **Store Owner** → `/store-owner/dashboard` (not yet built UI)
- **Customer** → `/customer/dashboard` (not yet built UI)

### Current Working Features:
- ✅ Register new user
- ✅ Login with email/password
- ✅ JWT authentication
- ✅ Role-based access
- ✅ Browse products (public)
- ✅ Add to cart
- ✅ View cart
- ✅ Remove from cart

---

## 🔧 API Endpoints Available

### Authentication
```
POST /api/auth/register - Register new user
POST /api/auth/login - Login
GET /api/auth/me - Get current user (requires token)
```

### Admin Routes (requires admin role)
```
GET /api/admin/stores - View all stores
PATCH /api/admin/stores/:id/approve - Approve store
PATCH /api/admin/stores/:id/reject - Reject store
PATCH /api/admin/stores/:id/deactivate - Deactivate store
GET /api/admin/users - View all users
PATCH /api/admin/users/:id/deactivate - Deactivate user
PATCH /api/admin/users/:id/activate - Activate user
GET /api/admin/categories - View categories
POST /api/admin/categories - Create category
PUT /api/admin/categories/:id - Update category
DELETE /api/admin/categories/:id - Delete category
GET /api/admin/dashboard/stats - Dashboard statistics
```

### Store Owner Routes (requires storeOwner role)
```
POST /api/store-owner/stores - Create store
GET /api/store-owner/stores/my-store - Get my store
PUT /api/store-owner/stores/my-store - Update my store
GET /api/store-owner/products - Get my products
POST /api/store-owner/products - Create product
PUT /api/store-owner/products/:id - Update product
DELETE /api/store-owner/products/:id - Delete product
GET /api/store-owner/dashboard/stats - Dashboard stats
```

### Customer Routes (requires customer role)
```
GET /api/customer/profile - Get my profile
PUT /api/customer/profile - Update profile
DELETE /api/customer/account - Delete account
POST /api/customer/orders - Create order
GET /api/customer/orders - Get my orders
GET /api/customer/orders/:id - Get specific order
PATCH /api/customer/orders/:id/cancel - Cancel order
GET /api/customer/dashboard/stats - Dashboard stats
```

### Public Routes (no authentication required)
```
GET /api/products - View all products
GET /api/cart - View cart
POST /api/cart - Add to cart
DELETE /api/cart - Clear cart
DELETE /api/cart/:id - Remove item from cart
```

---

## 🎨 Next Steps (UI to Build)

### Admin Dashboard Components
- [ ] Store approval interface
- [ ] User management table
- [ ] Category CRUD interface
- [ ] Statistics dashboard

### Store Owner Dashboard Components
- [ ] Create store form with Leaflet map
- [ ] Product management (CRUD)
- [ ] Store statistics
- [ ] Edit store details

### Customer Dashboard Components
- [ ] Profile management form
- [ ] Order history list
- [ ] Order details view
- [ ] Order tracking

---

## 🧪 Testing the API with Postman/Thunder Client

### 1. Register a User
```http
POST http://localhost:3002/auth/register
Content-Type: application/json

{
  "email": "test@email.com",
  "password": "test123",
  "firstName": "Test",
  "lastName": "User",
  "role": "customer"
}
```

### 2. Login
```http
POST http://localhost:3002/auth/login
Content-Type: application/json

{
  "email": "test@email.com",
  "password": "test123"
}
```

**Response:** Copy the `token` from response

### 3. Use Protected Route
```http
GET http://localhost:3002/customer/profile
Authorization: Bearer YOUR_TOKEN_HERE
```

---

## 📊 Database Collections

Your MongoDB now has these collections:
- **users** - User accounts with roles
- **stores** - Store information (empty until store owners create)
- **products** - Products (existing 8 products)
- **categories** - Product categories (empty, admin needs to add)
- **orders** - Customer orders (empty until customers purchase)
- **cartitems** - Shopping cart items

---

## ⚡ Quick Commands Reference

### Start Everything
```cmd
cd c:\e-commerce
start-all.bat
```

### View Cart in MongoDB
```cmd
cd c:\e-commerce\backend
node view-cart.js
```

### Check if Servers Running
```cmd
# Backend
curl http://localhost:3002

# Frontend
curl http://localhost:4200
```

---

## 🐛 Common Issues

### Login button not working?
- Check browser console (F12)
- Make sure backend is running on port 3002
- Check if MongoDB is running

### Can't see login page?
- Go to: `http://localhost:4200/auth/login`
- Or click "Login" in top-right header

### Token not working?
- Token expires in 24 hours
- Clear localStorage and login again
- Check browser console for errors

---

## ✨ You're Ready!

1. ✅ Backend with role-based API is running
2. ✅ Frontend with login/register is ready
3. ✅ MongoDB storing users and data
4. ✅ JWT authentication working
5. ✅ Role-based access control active

**Next:** Register users and start building the dashboard UIs!
