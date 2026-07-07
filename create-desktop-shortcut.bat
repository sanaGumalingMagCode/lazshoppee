@echo off
echo Creating desktop shortcut for Lazshoppee startup...

set SCRIPT_PATH=%~dp0startup-after-restart.bat
set SHORTCUT_PATH=%USERPROFILE%\Desktop\Start Lazshoppee.lnk

powershell -Command "$WshShell = New-Object -ComObject WScript.Shell; $Shortcut = $WshShell.CreateShortcut('%SHORTCUT_PATH%'); $Shortcut.TargetPath = '%SCRIPT_PATH%'; $Shortcut.WorkingDirectory = '%~dp0'; $Shortcut.IconLocation = 'shell32.dll,137'; $Shortcut.Description = 'Start Lazshoppee E-Commerce Platform'; $Shortcut.Save()"

if exist "%SHORTCUT_PATH%" (
    echo.
    echo ✅ SUCCESS!
    echo.
    echo Desktop shortcut created: "Start Lazshoppee"
    echo.
    echo You can now double-click the shortcut on your desktop
    echo to start Lazshoppee after restarting your laptop!
    echo.
) else (
    echo.
    echo ❌ Failed to create shortcut
    echo.
    echo Please run this script as Administrator
    echo.
)

pause
