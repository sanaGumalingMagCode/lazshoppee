# 🚀 How to Start Lazshoppee System

## ⚠️ CRITICAL: You Need TWO Servers Running

Your system requires **both servers** to be running simultaneously:

1. **Backend Server** (Port 3002) - API and Database
2. **Frontend Server** (Port 4200) - Angular Application

## 🐛 Current Problem

You're seeing **504 Gateway Timeout errors** because:
- Frontend is running ✅ (Port 4200)
- Backend is NOT running ❌ (Port 3002)
- Frontend can't reach backend → Timeout errors

## ✅ Solution: Start Both Servers

### Method 1: Use Batch Script (EASIEST)

**Double-click this file:**
```
start-lazshoppee.bat
```

This will:
- Start MongoDB (if not running)
- Start backend server in one terminal
- Start frontend server in another terminal
- Open browser to http://localhost:4200

### Method 2: Manual Start (Two Terminals)

**Terminal 1 - Backend:**
```bash
cd c:\e-commerce\backend
npm start
```

Wait for:
```
✅ Connected to MongoDB
🚀 Server is running on http://localhost:3002
```

**Terminal 2 - Frontend:**
```bash
cd c:\e-commerce
npm start
```

Wait for:
```
Angular is running in development mode
** Angular Live Development Server is listening on localhost:4200 **
```

### Method 3: PowerShell Split Terminals

```powershell
# Terminal 1
cd c:\e-commerce\backend
npm start

# Terminal 2 (new terminal)
cd c:\e-commerce
npm start
```

## 🔍 Verify Servers Are Running

### Check Backend (Port 3002)
Open browser: http://localhost:3002

Should see:
```json
{"message":"E-Commerce API is running"}
```

### Check Frontend (Port 4200)
Open browser: http://localhost:4200

Should see the Lazshoppee homepage.

### Check Processes
```powershell
Get-Process | Where-Object {$_.ProcessName -like "*node*"}
```

Should show **2 node processes**.

## 🐛 Troubleshooting

### "Port already in use"

**Backend (3002):**
```powershell
netstat -ano | findstr :3002
taskkill /PID <PID> /F
```

**Frontend (4200):**
```powershell
netstat -ano | findstr :4200
taskkill /PID <PID> /F
```

### "MongoDB connection error"

**Start MongoDB:**
```bash
# If installed as Windows service
net start MongoDB

# Or start manually
mongod --dbpath="C:\data\db"
```

### "Cannot find module" errors

**Reinstall dependencies:**
```bash
# Backend
cd backend
npm install

# Frontend
cd ..
npm install
```

### Both servers running but still getting 504 errors

1. **Wait 30 seconds** - Backend needs time to connect to MongoDB
2. **Check backend logs** - Look for errors in backend terminal
3. **Restart backend** - Ctrl+C and npm start again
4. **Check MongoDB** - Make sure MongoDB service is running

## 📝 What Each Server Does

### Backend Server (Port 3002)
- Handles API requests
- Connects to MongoDB
- Manages authentication
- Processes orders, products, cart, etc.
- **REQUIRED for the app to work**

### Frontend Server (Port 4200)
- Serves Angular application
- Proxies API calls to backend (via proxy.conf.json)
- Provides the user interface
- Hot-reloads when code changes

## 🎯 Quick Start Checklist

- [ ] MongoDB is running
- [ ] Backend server started (Terminal 1)
- [ ] See "✅ Connected to MongoDB" in backend terminal
- [ ] Frontend server started (Terminal 2)
- [ ] See "Angular Live Development Server" message
- [ ] Browser opens to http://localhost:4200
- [ ] No 504 errors in browser console
- [ ] Can login and use the app

## 🔐 Default Credentials

Once both servers are running, login with:

**Admin:**
```
Email: admin@lazshoppee.com
Password: admin123
```

**Customer:**
```
Email: branber0@gmail.com
Password: password123
```

**Store Owner:**
```
Email: branber23@gmail.com
Password: password123
```

## ⚡ Common Commands

```bash
# List all users in database
cd backend
npm run list-users

# Reset password
npm run reset-password
node reset-password.js email@test.com newpass

# Create admin
npm run create-admin

# Check backend is responding
curl http://localhost:3002

# Check running processes
Get-Process | Where-Object {$_.ProcessName -like "*node*"}
```

## 🆘 Still Having Issues?

1. **Close ALL terminals**
2. **Make sure MongoDB is running**: `net start MongoDB`
3. **Open TWO new terminals**
4. **Start backend first**, wait for "Connected to MongoDB"
5. **Then start frontend**
6. **Wait 1 minute** for everything to initialize
7. **Try accessing** http://localhost:4200

---

**Remember:** Both servers MUST be running for the system to work!

