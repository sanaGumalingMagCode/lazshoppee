@echo off
echo ========================================
echo     LAZSHOPPEE - Starting All Servers
echo ========================================
echo.

REM Check if MongoDB is running
echo [1/3] Checking MongoDB...
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo ✓ MongoDB is already running
) else (
    echo × MongoDB is not running
    echo   Please start MongoDB first!
    echo   Run: net start MongoDB
    echo.
    pause
    exit /b 1
)

echo.
echo [2/3] Starting Backend Server (Node.js on port 3002)...
echo.
start "Lazshoppee Backend" cmd /k "cd /d %~dp0backend && npm start"

REM Wait for backend to start
timeout /t 5 /nobreak >nul

echo.
echo [3/3] Starting Frontend Server (Angular on port 4200)...
echo.
start "Lazshoppee Frontend" cmd /k "cd /d %~dp0 && npm start"

echo.
echo ========================================
echo   All servers are starting...
echo ========================================
echo.
echo Backend:  http://localhost:3002
echo Frontend: http://localhost:4200
echo.
echo Two new command windows have opened:
echo  - Lazshoppee Backend (Node.js)
echo  - Lazshoppee Frontend (Angular)
echo.
echo Keep both windows open while using the app!
echo.
echo Press any key to close this window...
pause >nul
