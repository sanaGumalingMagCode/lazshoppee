@echo off
echo ========================================
echo   LAZSHOPPEE - Force Refresh & Rebuild
echo ========================================
echo.

echo [1/4] Stopping any running Angular dev server...
taskkill /F /IM node.exe /FI "WINDOWTITLE eq Lazshoppee*" 2>nul

echo.
echo [2/4] Clearing Angular build cache...
if exist ".angular" (
    rmdir /S /Q ".angular"
    echo ✓ Angular cache cleared
) else (
    echo ✓ No Angular cache to clear
)

echo.
echo [3/4] Clearing dist folder...
if exist "dist" (
    rmdir /S /Q "dist"
    echo ✓ Dist folder cleared
) else (
    echo ✓ No dist folder to clear
)

echo.
echo [4/4] Starting fresh Angular dev server...
echo.
echo ========================================
echo   Server is starting...
echo ========================================
echo.
echo IMPORTANT: 
echo 1. After server starts, open browser
echo 2. Press Ctrl+Shift+R (hard refresh)
echo 3. Or press F12, right-click refresh, select "Empty Cache and Hard Reload"
echo.
echo Starting server now...
echo.

npm start
