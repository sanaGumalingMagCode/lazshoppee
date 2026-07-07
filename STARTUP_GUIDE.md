# 🚀 Lazshoppee Startup Guide

## Quick Start

### Option 1: Use Startup Script (Recommended)

**Windows Command Prompt:**
```cmd
start-all-servers.bat
```

**PowerShell:**
```powershell
.\start-all-servers.ps1
```

The script will:
1. ✅ Check if MongoDB is running
2. 🟢 Start Backend (Node.js on port 3002)
3. 🔵 Start Frontend (Angular on port 4200)
4. Open two separate windows for each server

---

## Manual Startup

### Step 1: Start MongoDB

**Check if MongoDB is running:**
```cmd
tasklist | findstr mongod
```

**If not running, start it:**
```cmd
net start MongoDB
```

Or start manually:
```cmd
mongod --dbpath "C:\data\db"
```

### Step 2: Start Backend Server

Open a terminal in the project root:
```cmd
cd backend
npm start
```

**Expected output:**
```
🚀 Server is running on http://localhost:3002
✅ Connected to MongoDB
```

### Step 3: Start Frontend Server

Open another terminal in the project root:
```cmd
npm start
```

**Expected output:**
```
** Angular Live Development Server is listening on localhost:4200 **
✔ Compiled successfully.
```

---

## Verification

### Check Backend is Running

1. **Browser:** http://localhost:3002
   - Should see: `{"message":"E-Commerce API is running"}`

2. **Test API:**
   - Products: http://localhost:3002/products
   - Should return JSON array of products

### Check Frontend is Running

1. **Browser:** http://localhost:4200
   - Should load Lazshoppee homepage

2. **Check Console:** (F12 → Console)
   - No red errors
   - Should see: "Angular is running in development mode"

---

## Troubleshooting

### MongoDB Not Running

**Error:** `× MongoDB is not running`

**Solution:**
```cmd
net start MongoDB
```

If service doesn't exist:
```cmd
mongod --dbpath "C:\data\db"
```

### Port Already in Use

**Error:** `Port 3002 is already in use` or `Port 4200 is already in use`

**Solution:**

**For Backend (Port 3002):**
```cmd
netstat -ano | findstr :3002
taskkill /PID <PID> /F
```

**For Frontend (Port 4200):**
```cmd
netstat -ano | findstr :4200
taskkill /PID <PID> /F
```

### Backend Connection Error

**Error:** `Failed to connect to MongoDB`

**Check:**
1. MongoDB is running: `tasklist | findstr mongod`
2. Connection string in `backend/.env`:
   ```
   MONGODB_URI=mongodb://127.0.0.1:27017/ecommerce
   ```
3. Restart backend

### Frontend Can't Connect to Backend

**Error:** `504 Gateway Timeout` or `Failed to load resource`

**Check:**
1. Backend is running on port 3002
2. Proxy config in `proxy.conf.json`:
   ```json
   {
     "/api": {
       "target": "http://localhost:3002",
       "secure": false
     }
   }
   ```
3. Restart frontend: `npm start`

---

## Stopping Servers

### Stop Backend
- Press `Ctrl+C` in the backend terminal
- Or close the "Lazshoppee Backend" window

### Stop Frontend
- Press `Ctrl+C` in the frontend terminal
- Or close the "Lazshoppee Frontend" window

### Stop MongoDB (Optional)
```cmd
net stop MongoDB
```

---

## Server URLs

| Service | URL | Port |
|---------|-----|------|
| Frontend | http://localhost:4200 | 4200 |
| Backend API | http://localhost:3002 | 3002 |
| MongoDB | mongodb://127.0.0.1:27017 | 27017 |

---

## Login Credentials

### Customer Account
```
Email: branber0@gmail.com
Password: password123
```

### Store Owner Account
```
Email: branber23@gmail.com
Password: password123
```

### Admin Account
```
Email: admin@lazshoppee.com
Password: admin123
```

---

## Development Workflow

### 1. Start Development Session
```cmd
start-all-servers.bat
```

### 2. Make Changes
- Edit code in your IDE
- Frontend auto-reloads (Angular)
- Backend requires restart for changes

### 3. Restart Backend (if needed)
- Press `Ctrl+C` in backend window
- Run `npm start` again

### 4. End Development Session
- Close both server windows
- Or press `Ctrl+C` in each terminal

---

## Additional Scripts

Located in `backend/` folder:

### Create Admin User
```cmd
cd backend
node create-admin.js
```

### List All Users
```cmd
cd backend
npm run list-users
```

### Reset User Password
```cmd
cd backend
npm run reset-password
```

### Migrate Cart Data
```cmd
cd backend
npm run migrate-cart
```

---

## Performance Tips

### Speed Up Startup

1. **Keep MongoDB Running**
   - Don't stop MongoDB between dev sessions
   - Saves ~5 seconds on startup

2. **Use SSD**
   - Keep project on SSD drive
   - Faster npm installs and builds

3. **Close Unused Apps**
   - Chrome/VS Code can be memory-heavy
   - Close unused tabs/windows

### Hot Reload

- **Frontend:** Auto-reloads on file save ✅
- **Backend:** Manual restart needed after changes

To auto-restart backend, install nodemon:
```cmd
cd backend
npm install --save-dev nodemon
```

Update `backend/package.json`:
```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

Then use:
```cmd
npm run dev
```

---

## Common Commands

### Install Dependencies
```cmd
# Root (Frontend)
npm install

# Backend
cd backend
npm install
```

### Update Dependencies
```cmd
npm update
```

### Clear Cache (if issues)
```cmd
# Frontend
npm cache clean --force
rm -rf node_modules package-lock.json
npm install

# Backend
cd backend
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

## Quick Reference

### Start Everything
```cmd
start-all-servers.bat
```

### Check Status
```cmd
# MongoDB
tasklist | findstr mongod

# Backend
curl http://localhost:3002

# Frontend
curl http://localhost:4200
```

### Stop Everything
- Close all server windows
- Or press `Ctrl+C` in each terminal

---

## Need Help?

1. Check this guide
2. Review error messages in console
3. Check `START_SERVERS.md` for detailed setup
4. Verify all dependencies are installed:
   ```cmd
   npm list
   cd backend && npm list
   ```

---

**Happy Coding! 🎉**
