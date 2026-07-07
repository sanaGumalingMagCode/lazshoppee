# Quick Start Guide - Courier Feature

## 🚀 Ready to Test in 3 Minutes!

### Prerequisites
✅ Backend is running (Terminal ID: 1)
✅ MongoDB is connected
✅ Courier account created

### Quick Test Flow

#### 1. Login as Courier (30 seconds)
```
URL: http://localhost:4200/auth/login
Email: courier@lazshoppee.com
Password: password123
```

You'll be redirected to: `http://localhost:4200/courier/dashboard`

#### 2. View Your Dashboard (10 seconds)
You should see:
- 📦 Total Deliveries: 0
- ✅ Completed: 0
- 🚚 Active Deliveries: 0
- 📊 Success Rate: 0%

This is normal for a new account!

#### 3. Check Available Orders (20 seconds)
- Click "Available Orders" tab
- You might see orders with status 'processing' or 'shipped'
- If empty, you need to create a test order first (see below)

#### 4. Create Test Order (Optional - 2 minutes)

**As Customer:**
1. Logout (click your name → Logout)
2. Login as customer:
   - Email: `branber0@gmail.com`
   - Password: `password123`
3. Browse products: http://localhost:4200/products
4. Add any product to cart
5. Go to cart and checkout
6. Fill in shipping address and complete order

**Make Order Available for Courier:**
The order starts with 'pending' status. To make it available for courier pickup, you need to change it to 'processing' or 'shipped'.

**Option A: Using MongoDB directly**
```bash
# Open MongoDB shell
mongo ecommerce

# List orders
db.orders.find().pretty()

# Update the latest order to processing
db.orders.updateOne(
  { status: "pending" },
  { $set: { status: "processing" } }
)
```

**Option B: Using Admin Dashboard** (if you have admin features to change order status)

#### 5. Accept the Order (30 seconds)
1. Login as courier again
2. Go to "Available Orders" tab
3. Click "View Details" on an order
4. Click "Accept Order" button
5. Order moves to "My Deliveries" tab

#### 6. Update Delivery Status (1 minute)
1. In "My Deliveries" tab
2. Click "Update Status" button
3. Select "In Transit"
4. Location: "Manila Sorting Center"
5. Notes: "Package sorted and loaded"
6. Click "Update Status"

#### 7. Add Location Update (30 seconds)
1. Click "Add Location" button
2. Location: "Quezon City Hub"
3. Notes: "Package in transit to delivery area"
4. Click "Add Update"

#### 8. Complete Delivery (1 minute)
1. Click "Update Status" button
2. Select "Out for Delivery"
3. Click "Update Status"
4. Click "Confirm Delivery" button
5. Received By: "John Doe"
6. Signature: "JD123"
7. Notes: "Delivered successfully"
8. Click "Confirm Delivery"

#### 9. View Tracking as Customer (1 minute)
1. Logout from courier
2. Login as customer: `branber0@gmail.com` / `password123`
3. Go to "Orders" tab
4. Click "View" on your order
5. Scroll down to see "Delivery Tracking" section
6. Admire the beautiful tracking timeline! 🎉

## Expected Results

### Courier Dashboard
- Stats should update after delivery
- Order should show in "My Deliveries" with green "Delivered" badge

### Customer Order View
- Tracking history with timeline
- All location updates visible
- Delivery proof displayed
- Timestamps for each update

## Common Issues

### No available orders?
- Create a test order as customer
- Update order status to 'processing' in MongoDB
- Refresh courier dashboard

### Can't accept order?
- Make sure you're logged in as courier
- Check that order isn't already assigned
- Verify backend is running

### Tracking not showing?
- Hard refresh (Ctrl+Shift+R)
- Check browser console for errors
- Verify order has trackingHistory

## Screenshots Expected

### Courier Dashboard
- Modern gradient cards for stats
- Clean tabbed interface
- Order cards with action buttons

### Tracking Timeline (Customer View)
- Vertical timeline with dots
- Green dot for latest update
- Location pins with icons
- Clean, professional look

## Need Help?

1. Check backend logs in terminal
2. Check browser console (F12)
3. Restart servers: `startup-after-restart.bat`
4. Read full docs: `COURIER_FEATURE.md`

---

**Enjoy your new delivery tracking system!** 🚚✨
