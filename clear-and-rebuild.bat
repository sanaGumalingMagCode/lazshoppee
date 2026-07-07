@echo off
echo =====================================
echo   Clearing Cache and Rebuilding
echo =====================================
echo.

echo [1/4] Stopping any running ng serve...
taskkill /F /IM node.exe /T 2>nul
timeout /t 2 /nobreak >nul

echo [2/4] Clearing Angular cache...
if exist .angular rd /s /q .angular
if exist dist rd /s /q dist
echo Cache cleared!

echo [3/4] Building project...
call ng build --configuration development
if errorlevel 1 (
    echo.
    echo *** BUILD FAILED ***
    echo Check the errors above
    pause
    exit /b 1
)

echo.
echo [4/4] Build successful!
echo.
echo =====================================
echo   Ready to Start!
echo =====================================
echo.
echo Next steps:
echo   1. Run: ng serve
echo   2. Open browser to http://localhost:4200
echo   3. Press Ctrl+Shift+R to hard refresh
echo   4. Test checkout again
echo.
pause
