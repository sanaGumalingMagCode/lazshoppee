@echo off
COLOR 0A
title Lazshoppee - Complete Startup Script

echo.
echo ========================================================
echo          LAZSHOPPEE - COMPLETE STARTUP
echo ========================================================
echo.
echo This script will start everything you need:
echo  1. MongoDB service
echo  2. Database initialization (if needed)
echo  3. Backend server (Node.js)
echo  4. Frontend server (Angular)
echo.
echo Press Ctrl+C to cancel, or
pause

REM ========================================
REM STEP 1: Check and Start MongoDB
REM ========================================
echo.
echo ========================================================
echo [1/6] Checking MongoDB...
echo ========================================================

tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo ✓ MongoDB is already running
) else (
    echo × MongoDB is not running
    echo   Attempting to start MongoDB service...
    net start MongoDB 2>NUL
    if "%ERRORLEVEL%"=="0" (
        echo ✓ MongoDB service started successfully
    ) else (
        echo.
        echo ⚠️  MongoDB service not available
        echo    Please start MongoDB manually:
        echo    Option 1: net start MongoDB
        echo    Option 2: mongod --dbpath "C:\data\db"
        echo.
        echo    Then run this script again.
        echo.
        pause
        exit /b 1
    )
)

REM Wait for MongoDB to be ready
timeout /t 3 /nobreak >nul

REM ========================================
REM STEP 2: Check Database and Seed if Needed
REM ========================================
echo.
echo ========================================================
echo [2/6] Checking Database...
echo ========================================================
cd backend

REM Check if products exist
node -e "const mongoose = require('mongoose'); const Product = require('./models/Product'); mongoose.connect('mongodb://127.0.0.1:27017/ecommerce').then(async () => { const count = await Product.countDocuments(); console.log('Products in database:', count); process.exit(count > 0 ? 0 : 1); }).catch(() => process.exit(1));" 2>NUL

if "%ERRORLEVEL%"=="0" (
    echo ✓ Database has data
    echo   Checking product images...
    node fix-product-images.js 2>NUL
) else (
    echo × Database is empty or not accessible
    echo   Seeding database with initial data...
    node seed-database.js
    if "%ERRORLEVEL%"=="0" (
        echo ✓ Database seeded successfully
        node fix-product-images.js
    ) else (
        echo ⚠️  Failed to seed database
        echo    Please check MongoDB is running
        cd ..
        pause
        exit /b 1
    )
)

cd ..

REM ========================================
REM STEP 3: Clear Frontend Cache
REM ========================================
echo.
echo ========================================================
echo [3/6] Clearing Frontend Cache...
echo ========================================================

if exist ".angular" (
    rmdir /S /Q ".angular" 2>NUL
    echo ✓ Angular cache cleared
) else (
    echo ✓ No cache to clear
)

REM ========================================
REM STEP 4: Start Backend Server
REM ========================================
echo.
echo ========================================================
echo [4/6] Starting Backend Server...
echo ========================================================
echo.

start "Lazshoppee Backend" cmd /k "color 0A && cd /d %~dp0backend && echo ╔════════════════════════════════════╗ && echo ║   LAZSHOPPEE BACKEND SERVER       ║ && echo ║   Port: 3002                       ║ && echo ╚════════════════════════════════════╝ && echo. && npm start"

echo ✓ Backend server starting in new window...
echo   Waiting for backend to initialize...

REM Wait for backend to be ready
timeout /t 8 /nobreak >nul

REM Check if backend is responding
curl -s http://localhost:3002 >nul 2>&1
if "%ERRORLEVEL%"=="0" (
    echo ✓ Backend server is responding
) else (
    echo ⚠️  Backend server may still be starting...
    echo    Continuing anyway...
)

REM ========================================
REM STEP 5: Start Frontend Server
REM ========================================
echo.
echo ========================================================
echo [5/6] Starting Frontend Server...
echo ========================================================
echo.

start "Lazshoppee Frontend" cmd /k "color 0B && cd /d %~dp0 && echo ╔════════════════════════════════════╗ && echo ║   LAZSHOPPEE FRONTEND SERVER      ║ && echo ║   Port: 4200                       ║ && echo ╚════════════════════════════════════╝ && echo. && npm start"

echo ✓ Frontend server starting in new window...
echo   This may take 30-60 seconds...

REM ========================================
REM STEP 6: Wait and Open Browser
REM ========================================
echo.
echo ========================================================
echo [6/6] Waiting for Servers to be Ready...
echo ========================================================
echo.

echo ⏳ Waiting 30 seconds for frontend to compile...
timeout /t 30 /nobreak >nul

echo.
echo ✓ Opening browser...
start http://localhost:4200

REM ========================================
REM SUCCESS!
REM ========================================
echo.
echo ========================================================
echo          STARTUP COMPLETE! ✨
echo ========================================================
echo.
echo ✅ MongoDB:  Running
echo ✅ Backend:  http://localhost:3002
echo ✅ Frontend: http://localhost:4200
echo ✅ Browser:  Opening...
echo.
echo ╔════════════════════════════════════════════════════╗
echo ║  Two server windows are now running:               ║
echo ║  1. Lazshoppee Backend (Green)                     ║
echo ║  2. Lazshoppee Frontend (Blue)                     ║
echo ║                                                    ║
echo ║  DO NOT CLOSE these windows while using the app!  ║
echo ╚════════════════════════════════════════════════════╝
echo.
echo IMPORTANT:
echo  - If browser shows errors, press Ctrl+Shift+R
echo  - Login as customer: branber0@gmail.com / password123
echo  - Keep both server windows open
echo.
echo To stop servers: Close both terminal windows
echo To restart: Run this script again
echo.
echo ========================================================
echo.
pause

