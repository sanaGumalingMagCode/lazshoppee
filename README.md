# Lazshoppee E-Commerce Platform

A complete multi-role e-commerce platform built with Angular and Node.js, featuring role-based dashboards for admins, store owners, and customers.

## 🚀 Features

### Three Role-Based Dashboards

- **Admin Dashboard**: Manage stores, users, categories, and view system statistics
- **Store Owner Dashboard**: Create and manage your store, add products, track sales
- **Customer Dashboard**: Browse products, manage cart, place orders, track order history

### Core Functionality

- JWT-based authentication with secure password hashing
- Product catalog with categories and search
- Shopping cart and order management
- Store approval workflow
- Interactive store location mapping with Leaflet
- Responsive Material Design UI

## 📋 Prerequisites

- **Node.js** (v16 or higher)
- **MongoDB** (v4.4 or higher)
- **Angular CLI** (v16)
- **Git**

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/sanaGumalingMagCode/lazshopee.git
cd lazshopee
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

### 4. Setup MongoDB

Make sure MongoDB is running on your machine:

```bash
# Windows (if installed as service)
net start MongoDB

# Or start manually
mongod --dbpath="C:\data\db"
```

The application will connect to `mongodb://127.0.0.1:27017/ecommerce`

### 5. Create Admin Account

```bash
cd backend
npm run create-admin
cd ..
```

This creates an admin account with:
- **Email**: admin@lazshoppee.com
- **Password**: admin123

## 🚀 Running the Application

### Option 1: Using Batch Script (Windows)

```bash
start-lazshoppee.bat
```

This will start both frontend and backend servers automatically.

### Option 2: Manual Start

**Terminal 1 - Backend (Port 3002):**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend (Port 4200):**
```bash
npm start
```

### Access the Application

- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:3002

## 👥 User Roles & Access

### Admin
- Email: admin@lazshoppee.com
- Password: admin123
- Dashboard: `/admin/dashboard`
- **Capabilities**: 
  - Approve/reject store applications
  - Manage users and stores
  - Create and manage categories
  - View system statistics

### Store Owner
- Register at `/auth/register` (select "Store Owner" role)
- Dashboard: `/store-owner/dashboard`
- **Capabilities**:
  - Create and manage your store
  - Add/edit/delete products
  - Set store location on interactive map
  - View store statistics

### Customer
- Register at `/auth/register` (select "Customer" role)
- Dashboard: `/customer/dashboard`
- **Capabilities**:
  - Browse and search products
  - Add products to cart
  - Place and track orders
  - Manage profile and addresses
  - Cancel orders

## 📁 Project Structure

```
lazshopee/
├── backend/                   # Node.js/Express backend
│   ├── models/               # MongoDB models (User, Store, Product, Order, etc.)
│   ├── routes/               # API routes
│   │   ├── auth.js          # Authentication routes
│   │   ├── admin.js         # Admin routes
│   │   ├── storeOwner.js    # Store owner routes
│   │   ├── customer.js      # Customer routes
│   │   ├── products.js      # Product routes
│   │   └── cart.js          # Cart routes
│   ├── server.js            # Express server setup
│   └── create-admin.js      # Admin account creation script
├── src/
│   ├── app/
│   │   ├── admin/           # Admin module
│   │   ├── store-owner/     # Store owner module
│   │   ├── customer/        # Customer module
│   │   ├── auth/            # Authentication module
│   │   ├── product/         # Product module
│   │   └── cart/            # Shopping cart module
│   └── assets/              # Images and static files
├── proxy.conf.json          # Angular proxy configuration
└── package.json
```

## 🔧 Configuration

### Backend Configuration

The backend uses MongoDB with the following connection:
- **Host**: 127.0.0.1
- **Port**: 27017
- **Database**: ecommerce

### Environment Variables

Create a `.env` file in the `backend/` directory (optional):

```env
PORT=3002
MONGODB_URI=mongodb://127.0.0.1:27017/ecommerce
JWT_SECRET=your-secret-key-here
```

## 🗺️ Store Location Mapping

The Store Owner dashboard includes an interactive Leaflet map for setting store locations:

- **Drag marker** to set exact location
- **Click map** to move marker
- **Scroll wheel** to zoom
- **Drag map** to pan

Map tiles are provided by OpenStreetMap.

## 🛒 Product Images

Product images should be placed in `src/assets/images/` with filenames like:
- `Product_01.jpg`
- `Product_02.jpg`
- etc.

When adding products, only enter the filename (e.g., "Product_01.jpg"), not the full path.

## 📦 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Admin
- `GET /api/admin/stats` - Get system statistics
- `GET /api/admin/stores` - Get all stores
- `PUT /api/admin/stores/:id/status` - Update store status
- `GET /api/admin/users` - Get all users
- `DELETE /api/admin/users/:id` - Delete user

### Store Owner
- `GET /api/storeOwner/dashboard/stats` - Get dashboard stats
- `POST /api/storeOwner/store` - Create store
- `PUT /api/storeOwner/store` - Update store
- `GET /api/storeOwner/products` - Get my products
- `POST /api/storeOwner/products` - Create product
- `PUT /api/storeOwner/products/:id` - Update product
- `DELETE /api/storeOwner/products/:id` - Delete product

### Customer
- `GET /api/customer/dashboard/stats` - Get dashboard stats
- `GET /api/customer/orders` - Get order history
- `GET /api/customer/profile` - Get profile
- `PUT /api/customer/profile` - Update profile

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:itemId` - Update cart item
- `DELETE /api/cart/:itemId` - Remove cart item
- `POST /api/cart/checkout` - Place order

## 🔒 Security

- Passwords are hashed using bcryptjs
- JWT tokens for authentication
- Protected routes with guards
- HTTP-only recommended for production cookies

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
mongo --eval "db.version()"

# Start MongoDB service
net start MongoDB
```

### Port Already in Use
```bash
# Kill process on port 3002 (backend)
netstat -ano | findstr :3002
taskkill /PID <PID> /F

# Kill process on port 4200 (frontend)
netstat -ano | findstr :4200
taskkill /PID <PID> /F
```

### Map Not Loading
- Clear browser cache
- Check browser console for errors
- Ensure Leaflet CSS is loaded: `node_modules/leaflet/dist/leaflet.css`
- Try restarting the development server

### Authentication Issues
- Clear browser local storage
- Check JWT token expiration
- Verify MongoDB connection

## 📝 License

This project is for educational purposes.

## 👨‍💻 Author

**Sana Gumaling**
- GitHub: [@sanaGumalingMagCode](https://github.com/sanaGumalingMagCode)

## 🙏 Acknowledgments

- Angular Material for UI components
- Leaflet for mapping functionality
- OpenStreetMap for map tiles
- MongoDB for database
- Express.js for backend framework

---

**Happy Selling on Lazshoppee! 🛍️**
