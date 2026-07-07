# Login Credentials for Lazshoppee E-Commerce Platform

## Test Accounts

### Admin Account
- **Email**: admin@lazshoppee.com
- **Password**: admin123
- **Dashboard**: http://localhost:4200/admin/dashboard
- **Permissions**: Full system access, user management

### Customer Account
- **Email**: branber0@gmail.com
- **Password**: password123
- **Dashboard**: http://localhost:4200/customer/dashboard
- **Features**: Shopping, cart, orders, messaging stores

### Store Owner Account
- **Email**: branber23@gmail.com
- **Password**: password123
- **Dashboard**: http://localhost:4200/store-owner/dashboard
- **Features**: Store management, products, orders, customer messages

### Courier Account
- **Email**: courier@lazshoppee.com
- **Password**: password123
- **Dashboard**: http://localhost:4200/courier/dashboard
- **Features**: Delivery management, order tracking, status updates

## Important Notes

- All test accounts use the password: **password123** (except admin: admin123)
- After laptop restart, run `startup-after-restart.bat` to start MongoDB and servers
- Backend must be running on port 3002 for the application to work
- Hard refresh browser (Ctrl+Shift+R) after starting servers to clear cache

## URLs

- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:3002
- **Product Catalog**: http://localhost:4200/products

## Password Reset

If you need to reset any account password:

```bash
cd c:\e-commerce
node backend\reset-password.js <email> <new-password>
```

Example:
```bash
node backend\reset-password.js courier@lazshoppee.com password123
```
