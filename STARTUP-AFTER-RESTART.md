# 🔄 STARTUP AFTER LAPTOP RESTART

## The Problem

When you turn off your laptop and turn it back on:
1. ❌ MongoDB service stops
2. ❌ Backend server not running
3. ❌ Frontend not running
4. ❌ Database data might be reset/lost

This causes errors like:
- 504 Gateway Timeout
- Failed to connect to MongoDB
- Products not loading
- 404 errors

---

## ✅ THE COMPLETE SOLUTION

### One-Click Startup (Easiest)

**Double-click this file EVERY TIME you restart your laptop:**
```
startup-after-restart.bat
```

This will:
1. ✅ Check/Start MongoDB
2. ✅ Check if database needs re-initialization
3. ✅ Start Backend server
4. ✅ Start Frontend server
5. ✅ Verify everything is working

---

## 📋 Manual Startup (If you prefer)

### Step 1: Start MongoDB

**Check if MongoDB is running:**
```cmd
tasklist | findstr mongod
```

**If NOT running, start it:**
```cmd
net start MongoDB
```

**If service doesn't exist:**
```cmd
mongod --dbpath "C:\data\db"
```

### Step 2: Check if Database Needs Data

**Run this script:**
```cmd
cd c:\e-commerce\backend
node check-and-seed.js
```

This will:
- Check if database has products
- If empty, seed initial data
- Create admin account if needed
- Fix product images

### Step 3: Start Backend

```cmd
cd c:\e-commerce\backend
npm start
```

**Wait for:**
```
✅ Connected to MongoDB
🚀 Server is running on http://localhost:3002
```

### Step 4: Start Frontend

**In a new terminal:**
```cmd
cd c:\e-commerce
npm start
```

**Wait for:**
```
✔ Compiled successfully
```

### Step 5: Open Browser

```
http://localhost:4200
```

---

## 🔧 Why This Happens

### MongoDB Data Not Persisting

**Possible causes:**
1. MongoDB not configured as Windows service
2. Data directory not properly set
3. MongoDB shutting down incorrectly

**Solution:** Use the startup script which checks and restores data

### Backend Not Auto-Starting

**Cause:** Node.js servers don't auto-start on Windows

**Solution:** Use startup script or manually start

---

## 🎯 BEST SOLUTION: Auto-Start Script

I'll create a script that:
1. Checks MongoDB
2. Checks database has data
3. Seeds data if needed
4. Starts both servers
5. Opens browser automatically

**Just double-click ONE file after restart!**

---

## 🚀 Quick Checklist After Restart

- [ ] Turn on laptop
- [ ] Double-click `startup-after-restart.bat`
- [ ] Wait 30-60 seconds
- [ ] Browser opens automatically
- [ ] Everything works!

---

## 🔍 Troubleshooting After Restart

### Error: "MongoDB not running"

**Fix:**
```cmd
net start MongoDB
```

Or manually:
```cmd
mongod --dbpath "C:\data\db"
```

### Error: "Port 3002 already in use"

**Fix:**
```cmd
taskkill /F /IM node.exe
```

Then restart backend.

### Error: "Database is empty"

**Fix:**
```cmd
cd backend
node seed-database.js
```

### Error: "Products not loading"

**Fix:**
```cmd
cd backend
node fix-product-images.js
```

---

## 💾 Make MongoDB Persist Data

### Option 1: Install MongoDB as Windows Service

```cmd
# Run as Administrator
mongod --install --dbpath "C:\data\db" --logpath "C:\data\log\mongodb.log"
```

Then MongoDB will auto-start with Windows.

### Option 2: Always use the startup script

The script will check and restore data automatically.

---

## 📝 What the Startup Script Does

```
1. Check MongoDB running → Start if needed
2. Connect to database
3. Check if products exist
   - If NO → Run seeder
   - If YES → Skip seeding
4. Check product images are correct
   - Fix if needed
5. Start Backend server
6. Wait for backend ready
7. Start Frontend server
8. Wait for frontend ready
9. Open browser
10. Done! ✅
```

---

## ⚡ Quick Commands Reference

| Task | Command |
|------|---------|
| Check MongoDB | `tasklist \| findstr mongod` |
| Start MongoDB | `net start MongoDB` |
| Start Backend | `cd backend && npm start` |
| Start Frontend | `npm start` |
| Check Products | `curl http://localhost:3002/products` |
| Seed Database | `cd backend && node seed-database.js` |
| Fix Images | `cd backend && node fix-product-images.js` |

---

## 🎯 Recommended Workflow

### Daily Use:

**When you start work:**
1. Double-click `startup-after-restart.bat`
2. Wait for browser to open
3. Start coding!

**When you finish:**
1. Just close the terminal windows
2. Shut down laptop normally

**Next day:**
1. Double-click `startup-after-restart.bat` again
2. Everything works!

---

## 🔐 Persistent Data Solution

To keep data between restarts:

### 1. Configure MongoDB Service

```cmd
# Run as Administrator
sc create MongoDB binPath= "\"C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe\" --service --dbpath=\"C:\data\db\"" DisplayName= "MongoDB" start= auto
```

### 2. Start Service

```cmd
net start MongoDB
```

### 3. Verify Auto-Start

```cmd
sc query MongoDB
```

Should show `STATE: RUNNING`

---

## ✅ Success Indicators

After running startup script, you should see:

**MongoDB:**
```
✓ MongoDB is running
```

**Backend Terminal:**
```
🚀 Server is running on http://localhost:3002
✅ Connected to MongoDB
```

**Frontend Terminal:**
```
✔ Compiled successfully
Angular is running in development mode
```

**Browser:**
- Opens automatically to http://localhost:4200
- Products load correctly
- No console errors

---

## 📞 Still Having Issues?

Run the diagnostic script:
```cmd
diagnose-startup.bat
```

This will check:
- MongoDB status
- Backend connectivity
- Database contents
- Image files
- Port availability

---

**Bottom line: Always run `startup-after-restart.bat` when you turn on your laptop!**

This is the easiest and most reliable way to ensure everything works.
