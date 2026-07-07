# How to Approve Orders

## Quick Answer

Your order has been approved! ✅

To approve orders in the future, use this simple command:

```bash
cd c:\e-commerce\backend
node approve-order.js latest
```

This will:
- Change order status from "pending" to "processing"
- Add tracking entry "Order approved and being processed"
- Make the order visible to couriers

---

## The Complete Flow

### 1. Customer Places Order
- Customer adds items to cart
- Fills shipping information
- Clicks "Place Order"
- **Order created with status: "pending"**
- Order shows in customer dashboard as "Pending"

### 2. Store Owner/Admin Approves Order ⭐ YOU ARE HERE
Currently, orders need to be approved manually using one of these methods:

#### Method A: Approve Latest Order (Easiest)
```bash
cd c:\e-commerce\backend
node approve-order.js latest
```

#### Method B: List All Pending Orders
```bash
cd c:\e-commerce\backend
node approve-order.js
```
This shows all pending orders with their IDs.

#### Method C: Approve Specific Order
```bash
cd c:\e-commerce\backend
node approve-order.js <ORDER_ID>
```

#### Method D: Using MongoDB Directly
```bash
mongo ecommerce
db.orders.updateOne(
  { status: "pending" },
  { $set: { status: "processing" } }
)
```

### 3. Courier Sees Order
Once status is "processing":
- Login as courier: courier@lazshoppee.com / password123
- Go to "Available Orders" tab
- Order appears there!
- Courier can accept it

### 4. Courier Accepts & Delivers
- Courier clicks "Accept Order"
- Status changes to "picked_up"
- Courier updates status: "in_transit", "out_for_delivery"
- Courier confirms delivery
- Status changes to "delivered"

### 5. Customer Sees Tracking
- Customer opens order in dashboard
- Sees complete tracking timeline
- Sees delivery proof

---

## Your Current Order

✅ **Status**: Processing (Approved!)
✅ **Order ID**: 6a4b4fb83961c25620c68db9
✅ **Customer**: Brandon BERNARDO

**What's Next?**
1. Refresh courier dashboard
2. Login as courier: courier@lazshoppee.com / password123
3. Check "Available Orders" tab
4. Your order should be there!

---

## Future: Order Management UI

Currently, order approval requires running a script or using MongoDB. 

**To Do (Future Enhancement)**:
- Add order management to Store Owner dashboard
- Add order management to Admin dashboard
- Allow status updates from UI
- Add order search and filtering
- Add bulk operations

For now, the script method works perfectly! 

---

## Common Commands

### See All Pending Orders
```bash
cd c:\e-commerce\backend
node approve-order.js
```

### Approve Latest Order
```bash
cd c:\e-commerce\backend
node approve-order.js latest
```

### Approve Specific Order
```bash
cd c:\e-commerce\backend
node approve-order.js 6a4b4fb83961c25620c68db9
```

### Check All Orders in Database
```bash
mongo ecommerce
db.orders.find().pretty()
```

### Check Order by ID
```bash
mongo ecommerce
db.orders.findOne({ _id: ObjectId("6a4b4fb83961c25620c68db9") })
```

---

## Troubleshooting

**Order not showing for courier?**
- Make sure status is "processing" or "shipped"
- Refresh courier dashboard
- Check: `node approve-order.js` to see order list

**Can't run the script?**
- Make sure you're in `c:\e-commerce\backend` directory
- Make sure Node.js is installed
- Make sure MongoDB is running

**Order stuck?**
- Use MongoDB to manually update:
  ```bash
  mongo ecommerce
  db.orders.updateOne(
    { _id: ObjectId("YOUR_ORDER_ID") },
    { $set: { status: "processing" } }
  )
  ```

---

## Quick Reference

| Order Status | Who Can See | Description |
|-------------|-------------|-------------|
| pending | Customer, Admin | Just created, awaiting approval |
| processing | Customer, Admin, **Courier** | Approved, ready for delivery |
| shipped | Customer, Admin, Courier | Package shipped |
| delivered | Customer, Admin, Courier | Successfully delivered |
| cancelled | Customer, Admin | Order cancelled |

**Couriers only see orders with status: "processing" or "shipped"**

---

## Your Order is Ready!

✅ Order approved and set to "processing"
✅ Order is now visible to couriers
✅ Couriers can accept and deliver it

**Test the courier flow now:**
1. Login as courier: http://localhost:4200/auth/login
2. Email: courier@lazshoppee.com
3. Password: password123
4. Go to "Available Orders" tab
5. See your order!
6. Accept it and track delivery

🎉 Everything is working! Enjoy testing the complete order flow!
