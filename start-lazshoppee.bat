@echo off
echo ========================================
echo Starting Lazshoppee E-Commerce Platform
echo ========================================
echo.

echo [1/2] Starting Backend Server (Port 3002)...
start "Lazshoppee Backend" cmd /k "cd /d %~dp0backend && npm start"

timeout /t 5 /nobreak >nul

echo [2/2] Starting Frontend Server (Port 4200)...
start "Lazshoppee Frontend" cmd /k "cd /d %~dp0 && ng serve --proxy-config proxy.conf.json"

echo.
echo ========================================
echo Lazshoppee is starting...
echo ========================================
echo Backend:  http://localhost:3002
echo Frontend: http://localhost:4200
echo.
echo Both servers are running in separate windows.
echo Close those windows to stop the servers.
echo.
pause
