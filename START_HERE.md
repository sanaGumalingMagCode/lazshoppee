# 🚀 START HERE - Lazshoppee E-Commerce Platform

## Quick Start Guide

### Prerequisites ✅
- ✅ Node.js installed (v18.20.0)
- ✅ MongoDB installed and running
- ✅ Angular CLI installed (v16.1.8)
- ✅ npm installed (v10.5.0)

---

## 🎯 STEP 1: Start MongoDB

Make sure MongoDB is running on your system.

**Check if MongoDB is running:**
```cmd
mongosh
```

If not running, start MongoDB service from Windows Services or use:
```cmd
net start MongoDB
```

---

## 🎯 STEP 2: Start Backend Server

**Open Command Prompt or PowerShell:**
```cmd
cd c:\e-commerce\backend
npm start
```

You should see:
```
Server running on port 3002
MongoDB Connected
```

**Backend is now running on:** http://localhost:3002

**Leave this terminal open!**

---

## 🎯 STEP 3: Start Frontend Application

**Open a NEW Command Prompt or PowerShell:**
```cmd
cd c:\e-commerce
ng serve --proxy-config proxy.conf.json
```

Wait for compilation to complete. You should see:
```
✔ Compiled successfully.
** Angular Live Development Server is listening on localhost:4200 **
```

**Frontend is now running on:** http://localhost:4200

**Leave this terminal open!**

---

## 🎯 STEP 4: Access the Application

Open your browser and navigate to:
```
http://localhost:4200
```

You should see the Lazshoppee homepage!

---

## 🎯 STEP 5: Register Your First Accounts

### Register as Admin
1. Click "Sign Up" in the header
2. Fill in the form:
   - First Name: `Admin`
   - Last Name: `User`
   - Email: `admin@lazshoppee.com`
   - Password: `admin123`
   - Confirm Password: `admin123`
   - **Role: Select "Admin"**
3. Click "Register"
4. You'll be redirected to: http://localhost:4200/admin/dashboard

### Register as Store Owner
1. Logout (click "Logout" in header)
2. Click "Sign Up"
3. Fill in the form:
   - First Name: `Store`
   - Last Name: `Owner`
   - Email: `owner@store.com`
   - Password: `owner123`
   - Confirm Password: `owner123`
   - **Role: Select "Store Owner"**
4. Click "Register"
5. You'll be redirected to: http://localhost:4200/store-owner/dashboard

### Register as Customer
1. Logout
2. Click "Sign Up"
3. Fill in the form:
   - First Name: `John`
   - Last Name: `Doe`
   - Email: `customer@email.com`
   - Password: `customer123`
   - Confirm Password: `customer123`
   - **Role: Select "Customer"**
4. Click "Register"
5. You'll be redirected to: http://localhost:4200/customer/dashboard

---

## 🎯 STEP 6: Test the Complete Workflow

### A. Admin Creates Categories
1. Login as Admin (admin@lazshoppee.com / admin123)
2. Go to Dashboard → Categories tab
3. Click "Add Category"
4. Create a category:
   - Name: `Electronics`
   - Description: `Electronic devices and gadgets`
   - Icon: `laptop` (Material Icon name)
5. Click "Create"

### B. Store Owner Creates Store
1. Login as Store Owner (owner@store.com / owner123)
2. Go to Dashboard → Store tab
3. Click "Create Store"
4. Fill in store details:
   - Store Name: `Tech Hub`
   - Description: `Your one-stop shop for electronics`
   - Contact Email: `contact@techhub.com`
   - Contact Phone: `+63 123 456 7890`
   - Address: `123 Main St, Manila, Philippines`
5. **Click on the map** to set store location
   - Or **drag the marker** to adjust
6. Click "Create Store"
7. **Status will be "Pending"**

### C. Admin Approves Store
1. Logout and login as Admin
2. Go to Dashboard → Stores tab
3. Click "Pending" filter
4. Find "Tech Hub" store
5. Click "Approve" button
6. Store is now **Approved**!

### D. Store Owner Adds Products
1. Logout and login as Store Owner
2. Go to Dashboard → Products tab
3. **Now you can add products!** (store is approved)
4. Click "Add Product"
5. Fill in product details:
   - Product Name: `Wireless Mouse`
   - Price: `599`
   - Stock: `50`
   - Image Filename: `Product_01.jpg`
   - Description: `Ergonomic wireless mouse`
6. Click "Create"
7. Product appears in your products list!

### E. Customer Browses and Orders
1. Logout and login as Customer
2. Click on "Lazshoppee" logo to go to homepage
3. Browse products
4. Click "Add to Cart" on a product
5. Go to Cart (shopping cart icon in header)
6. View cart items
7. (Note: Checkout can be implemented using customer dashboard)

### F. Customer Views Orders
1. Go to Dashboard (click Dashboard in header)
2. Go to Orders tab
3. View your order history
4. Click "View" on an order to see details
5. Cancel pending orders if needed

---

## 📱 Navigation Guide

### When NOT Logged In:
- **Homepage** (Products): http://localhost:4200/products
- **Product Detail**: http://localhost:4200/product/:id
- **Cart**: http://localhost:4200/cart
- **Login**: http://localhost:4200/auth/login
- **Register**: http://localhost:4200/auth/register

### When Logged In as Admin:
- **Dashboard**: http://localhost:4200/admin/dashboard
- Click "Dashboard" in header to access

### When Logged In as Store Owner:
- **Dashboard**: http://localhost:4200/store-owner/dashboard
- Click "Dashboard" in header to access

### When Logged In as Customer:
- **Dashboard**: http://localhost:4200/customer/dashboard
- Click "Dashboard" in header to access

---

## 🎨 Dashboard Features Overview

### 🔴 Admin Dashboard
**URL:** http://localhost:4200/admin/dashboard

**Features:**
- ✅ **Overview Tab** - System statistics
- ✅ **Stores Tab** - Approve/reject/deactivate stores
- ✅ **Users Tab** - Activate/deactivate user accounts
- ✅ **Categories Tab** - Create/edit/delete categories

### 🟠 Store Owner Dashboard
**URL:** http://localhost:4200/store-owner/dashboard

**Features:**
- ✅ **Overview Tab** - Store status and statistics
- ✅ **Store Tab** - Create/edit store with **Leaflet map**
- ✅ **Products Tab** - Add/edit/delete products

### 🔵 Customer Dashboard
**URL:** http://localhost:4200/customer/dashboard

**Features:**
- ✅ **Overview Tab** - Order statistics and recent orders
- ✅ **Profile Tab** - Edit profile and address
- ✅ **Orders Tab** - View and manage orders

---

## 📚 Documentation Available

All documentation is in the project root:

1. **START_HERE.md** (This file) - Quick start guide
2. **QUICK_START.md** - Login system quick guide
3. **DASHBOARD_GUIDE.md** - Complete dashboard user guide
4. **IMPLEMENTATION_GUIDE.md** - Technical documentation
5. **SYSTEM_COMPLETE.md** - System overview and features
6. **STARTUP_GUIDE.md** - Detailed startup instructions

---

## 🛑 Troubleshooting

### Backend won't start
**Problem:** Port 3002 already in use  
**Solution:** 
```cmd
netstat -ano | findstr :3002
taskkill /PID <PID> /F
```

### Frontend won't start
**Problem:** Port 4200 already in use  
**Solution:**
```cmd
netstat -ano | findstr :4200
taskkill /PID <PID> /F
```

### MongoDB not connecting
**Problem:** MongoDB not running  
**Solution:**
```cmd
net start MongoDB
```

### "Cannot access dashboard"
**Problem:** Not logged in or wrong role  
**Solution:**
- Logout and login again
- Check that your role matches the dashboard
- Clear browser cache (Ctrl + Shift + Delete)

### Images not showing
**Problem:** Image files not found  
**Solution:**
- Place images in `src/assets/images/` folder
- Use filename format: `Product_01.jpg`
- Don't include path in imageURL field

---

## 🔑 Test Credentials Reminder

**Admin:**
```
Email: admin@lazshoppee.com
Password: admin123
```

**Store Owner:**
```
Email: owner@store.com
Password: owner123
```

**Customer:**
```
Email: customer@email.com
Password: customer123
```

---

## ⚡ Quick Commands Reference

### Start Everything (Use 2 terminals)

**Terminal 1 - Backend:**
```cmd
cd c:\e-commerce\backend
npm start
```

**Terminal 2 - Frontend:**
```cmd
cd c:\e-commerce
ng serve --proxy-config proxy.conf.json
```

### Stop Everything
- Press `Ctrl + C` in both terminals
- Confirm with `Y`

---

## 🎉 You're Ready!

Your complete e-commerce platform is now running with:
✅ Admin Dashboard with full management capabilities  
✅ Store Owner Dashboard with map integration  
✅ Customer Dashboard with order tracking  
✅ Product browsing and shopping cart  
✅ Role-based authentication and authorization  

**Enjoy building your e-commerce platform! 🚀**

---

## 💡 Next Steps

1. ✅ **Test all features** - Go through the complete workflow
2. ✅ **Customize design** - Update colors, fonts, layouts
3. ✅ **Add real products** - Replace sample products
4. ✅ **Add product images** - Place images in `src/assets/images/`
5. ✅ **Extend features** - Add more functionality as needed

For detailed feature guides, see **DASHBOARD_GUIDE.md**

---

**Last Updated:** June 30, 2026  
**Version:** 1.0.0  
**Status:** ✅ Ready to Use
