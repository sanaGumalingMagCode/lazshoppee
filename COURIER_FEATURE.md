# Courier Delivery Tracking Feature

## Overview

The Courier feature enables real-time package tracking and delivery management for Lazshoppee. Couriers can accept orders, update delivery status, add location updates, and confirm deliveries. Customers can track their packages in real-time with detailed tracking history.

## Features

### For Couriers

#### Dashboard
- **Overview Tab**: View statistics (total deliveries, completed, active, success rate)
- **My Deliveries Tab**: Manage assigned orders
- **Available Orders Tab**: Browse and accept unassigned orders

#### Order Management
- **Accept Orders**: Claim available delivery orders
- **Update Status**: Change delivery status through multiple stages
  - Picked Up
  - In Transit
  - Out for Delivery
  - Delivered
  - Failed
  - Returned
- **Add Location Updates**: Track package movement with location and notes
- **Confirm Delivery**: Record delivery proof (receiver name, signature, notes)

### For Customers

#### Order Tracking
- View tracking history in order details
- See delivery status with timeline visualization
- Track package location updates
- View estimated delivery date
- See delivery proof after successful delivery

### For Store Owners

Orders can be assigned to couriers for delivery. The system automatically updates order status based on delivery progress.

## Delivery Status Flow

```
Pending → Picked Up → In Transit → Out for Delivery → Delivered
                           ↓
                    Failed / Returned
```

## Usage Guide

### For Couriers

1. **Login**
   - Email: `courier@lazshoppee.com`
   - Password: `password123`
   - Navigate to: http://localhost:4200/auth/login

2. **Accept an Order**
   - Go to "Available Orders" tab
   - Click "View Details" to see order information
   - Click "Accept Order" to claim the delivery
   - Order moves to "My Deliveries"

3. **Update Delivery Status**
   - Go to "My Deliveries" tab
   - Click "Update Status" on an order
   - Select new status (e.g., "In Transit")
   - Add location and notes
   - Set estimated delivery time (optional)
   - Click "Update Status"

4. **Add Location Update**
   - Click "Add Location" on an active delivery
   - Enter current location (e.g., "Manila Sorting Center")
   - Add optional notes
   - Click "Add Update"

5. **Confirm Delivery**
   - When status is "Out for Delivery"
   - Click "Confirm Delivery"
   - Enter receiver's name (required)
   - Add signature or confirmation code (optional)
   - Add delivery notes (optional)
   - Click "Confirm Delivery"

### For Customers

1. **Track an Order**
   - Login to customer dashboard
   - Go to "Orders" tab
   - Click "View" on any order
   - Scroll down to "Delivery Tracking" section

2. **View Tracking Information**
   - Tracking number (if assigned)
   - Current delivery status
   - Estimated delivery date
   - Timeline of all location updates
   - Delivery proof (if delivered)

## API Endpoints

### Courier Routes (`/courier`)

All routes require authentication and courier role.

#### GET `/courier/stats`
Get courier dashboard statistics
- Returns: totalDeliveries, completedDeliveries, activeDeliveries, failedDeliveries, successRate

#### GET `/courier/orders`
Get orders assigned to this courier
- Returns: Array of order objects with customer and product details

#### GET `/courier/orders/available`
Get orders available for acceptance
- Returns: Array of unassigned orders with status 'processing' or 'shipped'

#### POST `/courier/orders/:id/accept`
Accept/claim an order
- Updates order with courier ID and status to 'picked_up'

#### PUT `/courier/orders/:id/status`
Update delivery status
- Body: { deliveryStatus, location, notes, estimatedDelivery }
- Updates order status and adds to tracking history

#### POST `/courier/orders/:id/tracking`
Add location update without changing status
- Body: { location, notes }
- Adds entry to tracking history

#### PUT `/courier/orders/:id/proof`
Confirm delivery with proof
- Body: { receivedBy, signature, photo, notes }
- Marks order as delivered

## Database Schema

### Order Model Updates

```javascript
{
  // Existing fields...
  
  // Courier tracking fields
  courier: ObjectId (ref: 'User'),
  trackingNumber: String,
  deliveryStatus: String (enum),
  trackingHistory: [{
    status: String,
    location: String,
    notes: String,
    timestamp: Date,
    updatedBy: ObjectId
  }],
  estimatedDelivery: Date,
  actualDelivery: Date,
  deliveryProof: {
    photo: String,
    signature: String,
    receivedBy: String
  }
}
```

### User Model Updates

Added 'courier' to role enum:
```javascript
role: {
  type: String,
  enum: ['admin', 'customer', 'storeOwner', 'courier']
}
```

## Files Created/Modified

### Backend
- ✅ `backend/models/User.js` - Added courier role
- ✅ `backend/models/Order.js` - Added tracking fields
- ✅ `backend/routes/courier.js` - Courier API routes
- ✅ `backend/server.js` - Mounted courier routes
- ✅ `backend/create-courier.js` - Script to create courier account

### Frontend
- ✅ `src/app/courier/` - Courier module
- ✅ `src/app/courier/dashboard/` - Courier dashboard component
- ✅ `src/app/services/courier.service.ts` - Courier API service
- ✅ `src/app/auth/auth.service.ts` - Added courier role
- ✅ `src/app/app-routing.module.ts` - Added courier route
- ✅ `src/app/app.component.ts` - Added courier navigation
- ✅ `src/app/customer/dashboard/` - Added tracking display

## Testing Checklist

### Courier Dashboard
- [ ] Login as courier
- [ ] View dashboard statistics
- [ ] See available orders
- [ ] Accept an order
- [ ] Update order status
- [ ] Add location update
- [ ] Confirm delivery

### Customer Tracking
- [ ] Login as customer
- [ ] View order with tracking
- [ ] See tracking timeline
- [ ] View delivery proof (after delivery)

### Integration
- [ ] Order status syncs with delivery status
- [ ] Tracking history displays correctly
- [ ] Estimated delivery updates
- [ ] Delivery proof recorded properly

## Future Enhancements

- [ ] Photo upload for delivery proof
- [ ] Real-time GPS tracking
- [ ] Route optimization
- [ ] Push notifications for status updates
- [ ] Barcode scanning for packages
- [ ] Multi-package batching
- [ ] Delivery performance metrics
- [ ] Customer delivery ratings
- [ ] Failed delivery management workflow
- [ ] Automatic tracking number generation

## Troubleshooting

### Courier can't see available orders
- Ensure backend is running on port 3002
- Check that orders have status 'processing' or 'shipped'
- Verify courier is not already assigned to orders

### Tracking history not showing
- Refresh the page (Ctrl+Shift+R)
- Check that order has trackingHistory array
- Verify Order model includes courier fields

### Can't accept orders
- Verify courier is logged in
- Check that order is not already assigned
- Ensure MongoDB is running

## Support

For issues or questions:
1. Check backend logs in terminal
2. Check browser console for errors
3. Restart MongoDB and servers using `startup-after-restart.bat`
4. Clear browser cache and hard refresh (Ctrl+Shift+R)
