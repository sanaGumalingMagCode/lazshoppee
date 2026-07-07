@echo off
echo ========================================
echo Lazshoppee Complete Startup Script
echo ========================================
echo.

echo [Step 1/3] Checking MongoDB...
sc query MongoDB | find "RUNNING" >nul
if %errorlevel% equ 0 (
    echo MongoDB is already running ✓
) else (
    echo MongoDB is not running. Starting MongoDB...
    net start MongoDB
    if %errorlevel% equ 0 (
        echo MongoDB started successfully ✓
    ) else (
        echo Warning: Could not start MongoDB automatically
        echo Please start MongoDB manually or check if it's installed
        pause
    )
)
echo.

echo [Step 2/3] Starting Backend Server (Port 3002)...
start "Lazshoppee Backend" cmd /k "cd /d %~dp0backend && npm start"

echo Waiting 5 seconds for backend to initialize...
timeout /t 5 /nobreak >nul
echo.

echo [Step 3/3] Starting Frontend Server (Port 4200)...
start "Lazshoppee Frontend" cmd /k "cd /d %~dp0 && ng serve --proxy-config proxy.conf.json"

echo.
echo ========================================
echo ✓ Lazshoppee is starting!
echo ========================================
echo.
echo MongoDB:  Running
echo Backend:  http://localhost:3002
echo Frontend: http://localhost:4200
echo.
echo Wait 30 seconds, then open: http://localhost:4200
echo.
echo Both servers are running in separate windows.
echo Close those windows to stop the servers.
echo.
pause
