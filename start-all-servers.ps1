# LAZSHOPPEE - PowerShell Startup Script
# This script starts both Backend (Node.js) and Frontend (Angular) servers

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   LAZSHOPPEE - Starting All Servers" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if MongoDB is running
Write-Host "[1/3] Checking MongoDB..." -ForegroundColor Yellow
$mongoProcess = Get-Process mongod -ErrorAction SilentlyContinue
if ($mongoProcess) {
    Write-Host "✓ MongoDB is already running" -ForegroundColor Green
} else {
    Write-Host "× MongoDB is not running" -ForegroundColor Red
    Write-Host "  Please start MongoDB first!" -ForegroundColor Red
    Write-Host "  Run: net start MongoDB" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "[2/3] Starting Backend Server (Node.js on port 3002)..." -ForegroundColor Yellow
Write-Host ""

# Start Backend in new window
$backendPath = Join-Path $PSScriptRoot "backend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendPath'; Write-Host 'LAZSHOPPEE BACKEND' -ForegroundColor Green; npm start"

# Wait for backend to initialize
Write-Host "Waiting for backend to start..." -ForegroundColor Gray
Start-Sleep -Seconds 5

Write-Host ""
Write-Host "[3/3] Starting Frontend Server (Angular on port 4200)..." -ForegroundColor Yellow
Write-Host ""

# Start Frontend in new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot'; Write-Host 'LAZSHOPPEE FRONTEND' -ForegroundColor Green; npm start"

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  All servers are starting..." -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Backend:  " -NoNewline
Write-Host "http://localhost:3002" -ForegroundColor Blue
Write-Host "Frontend: " -NoNewline
Write-Host "http://localhost:4200" -ForegroundColor Blue
Write-Host ""
Write-Host "Two new PowerShell windows have opened:" -ForegroundColor Yellow
Write-Host " - Lazshoppee Backend (Node.js)" -ForegroundColor White
Write-Host " - Lazshoppee Frontend (Angular)" -ForegroundColor White
Write-Host ""
Write-Host "Keep both windows open while using the app!" -ForegroundColor Green
Write-Host ""
Write-Host "Press any key to close this window..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
