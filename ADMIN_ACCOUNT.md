# Admin Account Guide

## 🔐 Admin Account Credentials

There is **NO pre-existing admin account**. You must create one using one of the methods below.

---

## Method 1: Register Through Web UI (Easiest)

### Step 1: Go to Registration Page
Navigate to: **http://localhost:4200/auth/register**

Or click "Sign Up" in the header

### Step 2: Fill in the Form
```
First Name:         Admin
Last Name:          User
Email:              admin@lazshoppee.com
Password:           admin123
Confirm Password:   admin123
Role:               Admin (select from dropdown)
```

### Step 3: Click "Register"
- You'll be logged in automatically
- Redirected to: http://localhost:4200/admin/dashboard
- You can now access all admin features

---

## Method 2: Create Admin via Script (Alternative)

If you prefer to create the admin account directly in the database:

### Step 1: Open Terminal
Navigate to backend folder:
```cmd
cd c:\e-commerce\backend
```

### Step 2: Run the Script
```cmd
npm run create-admin
```

### Step 3: Login
- Go to: http://localhost:4200/auth/login
- Email: `admin@lazshoppee.com`
- Password: `admin123`

---

## 📋 Default Admin Credentials (After Creation)

```
Email:    admin@lazshoppee.com
Password: admin123
Role:     admin
```

**⚠️ IMPORTANT:** Change the password after first login for security!

---

## 🎯 What Admin Can Do

Once logged in as admin, you can:

### ✅ Dashboard Overview
- View system statistics
- See total users, stores, categories
- Monitor pending store approvals

### ✅ Store Management
- View all stores (pending, approved, rejected)
- Approve pending stores
- Reject stores with reason
- Deactivate active stores

### ✅ User Management
- View all users (admin, store owners, customers)
- Activate/deactivate user accounts
- See user roles and status

### ✅ Category Management
- Create product categories
- Edit category details
- Delete categories
- Manage category icons

---

## 🔄 Creating Multiple Admin Accounts

### Using Web UI:
1. Register with a different email
2. Select "Admin" role
3. Done!

### Using Script:
Edit `create-admin.js` and change:
```javascript
email: 'admin2@lazshoppee.com',
// ... other details
```

Then run:
```cmd
npm run create-admin
```

---

## 🧪 Test Accounts for Development

### Admin Account
```
Email:    admin@lazshoppee.com
Password: admin123
Role:     admin
```

### Store Owner Account (Create via UI)
```
Email:    owner@store.com
Password: owner123
Role:     Store Owner
```

### Customer Account (Create via UI)
```
Email:    customer@email.com
Password: customer123
Role:     Customer
```

---

## 🛠️ Troubleshooting

### Issue: "Email already exists"
**Solution:** The admin account already exists. Just login with the credentials.

### Issue: "Cannot create admin"
**Solution:** 
1. Check if MongoDB is running
2. Check if backend server is running
3. Verify `.env` file has correct MONGODB_URI

### Issue: "Cannot login"
**Solution:**
1. Verify you created the account first
2. Check email and password are correct
3. Ensure backend server is running on port 3002

---

## 📝 Admin Dashboard Access

**URL:** http://localhost:4200/admin/dashboard

**Features:**
- Overview Tab - System statistics
- Stores Tab - Manage store approvals
- Users Tab - Manage user accounts  
- Categories Tab - Manage product categories

---

## 🔒 Security Notes

1. **Change default password** after first login
2. **Use strong passwords** in production
3. **Limit admin accounts** to trusted users only
4. **Monitor admin activities** regularly
5. **Never share admin credentials**

---

## ✅ Quick Start

**To create admin and start testing:**

1. Register admin via UI (http://localhost:4200/auth/register)
2. Select "Admin" role
3. Login automatically redirects to admin dashboard
4. Start managing stores, users, and categories!

---

**Last Updated:** June 30, 2026  
**System Version:** 1.0.0
