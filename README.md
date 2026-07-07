# Lazshoppee E-Commerce Application

A full-stack e-commerce platform built with Angular 16 and Node.js, featuring role-based authentication, real-time cart management, order tracking, and courier delivery system.

## Features

### 🛒 Customer Features
- Browse products with detailed views
- Add products to cart with real-time updates
- Secure checkout with shipping address
- Order tracking with delivery status updates
- Message store owners
- Profile management

### 🏪 Store Owner Features
- Create and manage stores
- Add and manage products
- View and process orders
- Message customers
- Dashboard with analytics

### 📦 Courier Features
- View available delivery orders
- Accept and manage deliveries
- Update delivery status with location tracking
- Upload delivery proof
- Track delivery history

### 👨‍💼 Admin Features
- Manage users (customers, store owners, couriers)
- Manage stores and categories
- View all orders and transactions
- System-wide analytics

## Tech Stack

### Frontend
- **Angular 16** - Modern web framework
- **Angular Material** - UI component library
- **NgRx 16** - State management (Redux pattern)
- **RxJS** - Reactive programming
- **TypeScript** - Type-safe JavaScript

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Prerequisites

- **Node.js** (v16 or higher)
- **npm** (v8 or higher)
- **MongoDB** (v5 or higher)
- **Angular CLI** (v16)

## Installation

### 1. Clone Repository
```bash
git clone <your-repo-url>
cd e-commerce
```

### 2. Install Dependencies

**Frontend:**
```bash
npm install
```

**Backend:**
```bash
cd backend
npm install
```

### 3. Configure Environment

Create `backend/.env` file:
```env
PORT=3002
MONGODB_URI=mongodb://127.0.0.1:27017/ecommerce
JWT_SECRET=your-secret-key-change-this-in-production
```

### 4. Start MongoDB
```bash
# Windows
net start MongoDB

# Or if installed locally
mongod
```

### 5. Create Admin Account
```bash
cd backend
node create-admin.js
```

## Running the Application

### Option 1: Quick Start (Recommended)
```bash
# Run from root directory
restart-everything.bat
```

This will:
- Stop any running servers
- Clear Angular cache
- Start MongoDB
- Start backend (port 3002)
- Start frontend (port 4200)

### Option 2: Manual Start

**Backend:**
```bash
cd backend
node server.js
```

**Frontend (in new terminal):**
```bash
ng serve
```

### Option 3: After System Restart
```bash
startup-after-restart.bat
```

## Access the Application

- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:3002

## Default Accounts

### Admin
- Email: `admin@lazshoppee.com`
- Password: `admin123`

### Customer
- Email: `branber0@gmail.com`
- Password: `password123`

### Store Owner
- Email: `branber23@gmail.com`
- Password: `password123`

### Courier
- Email: `courier@lazshoppee.com`
- Password: `password123`

## Project Structure

```
e-commerce/
├── src/                          # Angular frontend source
│   ├── app/
│   │   ├── admin/               # Admin module
│   │   ├── auth/                # Authentication
│   │   ├── cart/                # Shopping cart
│   │   ├── courier/             # Courier module
│   │   ├── customer/            # Customer module
│   │   ├── product/             # Products
│   │   ├── store-owner/         # Store owner module
│   │   └── store/               # NgRx store
│   │       ├── actions/         # Redux actions
│   │       ├── reducers/        # Redux reducers
│   │       ├── effects/         # Redux side effects
│   │       └── selectors/       # Redux selectors
│   ├── assets/                  # Static assets
│   └── environments/            # Environment configs
├── backend/                     # Node.js backend
│   ├── models/                  # Mongoose models
│   ├── routes/                  # API routes
│   ├── middleware/              # Auth middleware
│   └── server.js                # Entry point
├── proxy.conf.json              # Angular proxy config
└── angular.json                 # Angular configuration
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Store Owner)
- `PUT /api/products/:id` - Update product (Store Owner)
- `DELETE /api/products/:id` - Delete product (Store Owner)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add item to cart
- `DELETE /api/cart/:id` - Remove item from cart
- `DELETE /api/cart` - Clear cart

### Orders
- `POST /api/checkout` - Checkout cart
- `GET /api/customer/orders` - Get customer orders
- `PUT /api/customer/orders/:id/cancel` - Cancel order

### Courier
- `GET /api/courier/available-orders` - Get deliverable orders
- `POST /api/courier/accept-order/:id` - Accept delivery
- `PUT /api/courier/update-tracking/:id` - Update delivery status

## State Management (NgRx)

The application uses NgRx for centralized state management:

- **Products State**: Product catalog and details
- **Cart State**: Shopping cart items and checkout
- **Auth State**: User authentication and session

### Using Redux DevTools
Install the Redux DevTools browser extension to debug state changes:
- [Chrome Extension](https://chrome.google.com/webstore/detail/redux-devtools)
- [Firefox Extension](https://addons.mozilla.org/en-US/firefox/addon/reduxdevtools/)

## Development

### Build
```bash
# Development build
ng build

# Production build
ng build --configuration production
```

### Run Tests
```bash
# Frontend tests
ng test

# Backend tests (if configured)
cd backend
npm test
```

### Lint
```bash
ng lint
```

## Troubleshooting

### Login Stuck on "Signing in..."
- Clear browser cache: `Ctrl+Shift+Delete`
- Use Incognito mode: `Ctrl+Shift+N`
- Hard refresh: `Ctrl+Shift+R`

### Checkout Logs Out User
- Make sure you're using the latest build
- Clear Angular cache: `rd /s /q .angular`
- Rebuild: `ng build --configuration development`

### Backend Connection Errors
- Check MongoDB is running: `net start MongoDB`
- Verify backend `.env` configuration
- Check port 3002 is not in use

### Port Already in Use
```bash
# Windows - Kill process on port
netstat -ano | findstr :4200
taskkill /PID <PID> /F
```

## Browser Support

- Chrome (recommended)
- Firefox
- Edge
- Safari

**Note**: Use Incognito mode for development to avoid cache issues.

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Create a pull request

## License

This project is for educational purposes.

## Contact

For questions or support, please open an issue.

---

**Built with ❤️ using Angular and Node.js**
