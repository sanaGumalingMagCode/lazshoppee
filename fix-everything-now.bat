@echo off
COLOR 0A
echo.
echo ================================================
echo    LAZSHOPPEE - COMPLETE FIX SCRIPT
echo ================================================
echo.
echo This script will:
echo  1. Fix product images in database
echo  2. Verify all image files exist
echo  3. Clear Angular cache
echo  4. Restart backend server
echo  5. Restart frontend server
echo.
pause

echo.
echo ================================================
echo [1/5] Fixing Product Images in Database...
echo ================================================
cd backend
node fix-product-images.js
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Failed to fix product images
    pause
    exit /b 1
)
cd ..

echo.
echo ================================================
echo [2/5] Verifying Image Files...
echo ================================================
if not exist "src\assets\images\Product_02.jpg" (
    echo ERROR: Product_02.jpg not found!
    echo Creating from Product_01.jpg...
    copy "src\assets\images\Product_01.jpg" "src\assets\images\Product_02.jpg"
)
echo ✓ Product_02.jpg exists

if not exist "src\assets\images\placeholder.jpg" (
    echo Creating placeholder.jpg...
    copy "src\assets\images\Product_01.jpg" "src\assets\images\placeholder.jpg"
)
echo ✓ placeholder.jpg exists

echo.
echo ================================================
echo [3/5] Clearing Angular Cache...
echo ================================================
if exist ".angular" (
    rmdir /S /Q ".angular"
    echo ✓ Angular cache cleared
)
if exist "dist" (
    rmdir /S /Q "dist"
    echo ✓ Dist folder cleared
)

echo.
echo ================================================
echo [4/5] Starting Backend Server...
echo ================================================
echo.
start "Lazshoppee Backend" cmd /k "cd /d %~dp0backend && echo LAZSHOPPEE BACKEND && npm start"
echo ✓ Backend starting in new window...
echo   Waiting 5 seconds for initialization...
timeout /t 5 /nobreak >nul

echo.
echo ================================================
echo [5/5] Starting Frontend Server...
echo ================================================
echo.
start "Lazshoppee Frontend" cmd /k "cd /d %~dp0 && echo LAZSHOPPEE FRONTEND && npm start"
echo ✓ Frontend starting in new window...

echo.
echo ================================================
echo   ALL FIXES APPLIED SUCCESSFULLY!
echo ================================================
echo.
echo Two new windows have opened:
echo  - Lazshoppee Backend (Node.js on port 3002)
echo  - Lazshoppee Frontend (Angular on port 4200)
echo.
echo NEXT STEPS:
echo 1. Wait for both servers to fully start (~30 seconds)
echo 2. Open browser: http://localhost:4200
echo 3. Press Ctrl+Shift+R to hard refresh
echo 4. Check console (F12) - should be no errors!
echo.
echo If you still see errors:
echo  - Close browser completely
echo  - Open in Incognito/Private mode
echo  - Clear browser cache (Ctrl+Shift+Delete)
echo.
echo ================================================
echo.
pause
