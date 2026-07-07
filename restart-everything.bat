@echo off
echo ==========================================
echo   RESTARTING BACKEND AND FRONTEND
echo ==========================================
echo.

echo [1/5] Stopping all Node.js processes...
taskkill /F /IM node.exe /T 2>nul
timeout /t 2 /nobreak >nul
echo Done!

echo.
echo [2/5] Clearing Angular cache...
if exist .angular rd /s /q .angular
if exist dist rd /s /q dist
echo Cache cleared!

echo.
echo [3/5] Starting MongoDB (if not running)...
net start MongoDB 2>nul
if errorlevel 1 (
    echo MongoDB already running or not installed as service
) else (
    echo MongoDB started!
)
timeout /t 2 /nobreak >nul

echo.
echo [4/5] Starting Backend Server...
start "Backend Server" cmd /k "cd backend && node server.js"
timeout /t 3 /nobreak >nul
echo Backend starting on http://localhost:3002

echo.
echo [5/5] Starting Frontend Server...
start "Frontend Server" cmd /k "ng serve"
echo Frontend starting on http://localhost:4200

echo.
echo ==========================================
echo   SERVERS STARTING!
echo ==========================================
echo.
echo Two new windows will open:
echo   1. Backend Server (port 3002)
echo   2. Frontend Server (port 4200)
echo.
echo Wait for:
echo   - Backend: "Server running on port 3002"
echo   - Frontend: "Compiled successfully"
echo.
echo Then open browser to: http://localhost:4200
echo.
echo Press Ctrl+C in those windows to stop servers.
echo.
pause
