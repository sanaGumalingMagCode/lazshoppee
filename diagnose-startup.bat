@echo off
COLOR 0E
title Lazshoppee - Startup Diagnostics

echo.
echo ========================================================
echo        LAZSHOPPEE - STARTUP DIAGNOSTICS
echo ========================================================
echo.

REM Check MongoDB
echo [1] Checking MongoDB...
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo     ✓ MongoDB is running
) else (
    echo     × MongoDB is NOT running
    echo       Fix: net start MongoDB
)

echo.
REM Check Backend Port
echo [2] Checking Backend (Port 3002)...
netstat -ano | findstr ":3002" >nul 2>&1
if "%ERRORLEVEL%"=="0" (
    echo     ✓ Backend port 3002 is in use (server running)
) else (
    echo     × Backend port 3002 is NOT in use (server not running)
    echo       Fix: cd backend ^&^& npm start
)

echo.
REM Check Frontend Port
echo [3] Checking Frontend (Port 4200)...
netstat -ano | findstr ":4200" >nul 2>&1
if "%ERRORLEVEL%"=="0" (
    echo     ✓ Frontend port 4200 is in use (server running)
) else (
    echo     × Frontend port 4200 is NOT in use (server not running)
    echo       Fix: npm start
)

echo.
REM Check Backend Response
echo [4] Testing Backend API...
curl -s http://localhost:3002 >nul 2>&1
if "%ERRORLEVEL%"=="0" (
    echo     ✓ Backend is responding
    curl -s http://localhost:3002/products >nul 2>&1
    if "%ERRORLEVEL%"=="0" (
        echo     ✓ Products API is working
    ) else (
        echo     × Products API not responding
    )
) else (
    echo     × Backend is NOT responding
    echo       Fix: Restart backend server
)

echo.
REM Check Database
echo [5] Checking Database...
cd backend
node -e "const mongoose = require('mongoose'); const Product = require('./models/Product'); mongoose.connect('mongodb://127.0.0.1:27017/ecommerce').then(async () => { const count = await Product.countDocuments(); console.log('     ✓ Database connected - Products:', count); process.exit(0); }).catch((err) => { console.log('     × Database error:', err.message); process.exit(1); });" 2>nul
cd ..

echo.
REM Check Image Files
echo [6] Checking Product Images...
if exist "src\assets\images\Product_01.jpg" (
    echo     ✓ Image files exist
) else (
    echo     × Image files missing
)

if exist "src\assets\images\placeholder.jpg" (
    echo     ✓ Placeholder image exists
) else (
    echo     × Placeholder image missing
    echo       Fix: copy Product_01.jpg to placeholder.jpg
)

echo.
REM Check Node Modules
echo [7] Checking Dependencies...
if exist "node_modules" (
    echo     ✓ Frontend node_modules exists
) else (
    echo     × Frontend node_modules missing
    echo       Fix: npm install
)

if exist "backend\node_modules" (
    echo     ✓ Backend node_modules exists
) else (
    echo     × Backend node_modules missing
    echo       Fix: cd backend ^&^& npm install
)

echo.
echo ========================================================
echo                    RECOMMENDATIONS
echo ========================================================
echo.

REM Give recommendations based on checks
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if NOT "%ERRORLEVEL%"=="0" (
    echo ⚠️  MongoDB is not running!
    echo    Run: net start MongoDB
    echo.
)

netstat -ano | findstr ":3002" >nul 2>&1
if NOT "%ERRORLEVEL%"=="0" (
    echo ⚠️  Backend server is not running!
    echo    Run: cd backend ^&^& npm start
    echo.
)

netstat -ano | findstr ":4200" >nul 2>&1
if NOT "%ERRORLEVEL%"=="0" (
    echo ⚠️  Frontend server is not running!
    echo    Run: npm start
    echo.
)

echo.
echo ========================================================
echo              QUICK FIX
echo ========================================================
echo.
echo To fix all issues at once, run:
echo    startup-after-restart.bat
echo.
echo ========================================================
echo.
pause
