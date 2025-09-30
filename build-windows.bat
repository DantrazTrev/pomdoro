@echo off
echo ===============================================
echo    Building Kawaii Pomodoro Timer for Windows
echo ===============================================
echo.

REM Check if Node.js is installed
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Create directories
if not exist "dist-desktop" mkdir dist-desktop
if not exist "assets" mkdir assets

REM Generate icons
echo Generating app icons...
node assets/generate-icons.js

REM Install dependencies for desktop
echo.
echo Installing dependencies for Windows app...
copy package-desktop.json package.json >nul
call npm install

REM Build Windows executable
echo.
echo Building Windows executable...
call npm run build-win-portable

if %errorlevel% equ 0 (
    echo.
    echo ===============================================
    echo    BUILD SUCCESSFUL!
    echo ===============================================
    echo.
    echo Your app is ready at:
    echo   dist-desktop\KawaiiPomodoro-Portable.exe
    echo.
    echo Double-click the exe file to run your cute Pomodoro timer!
    echo.
) else (
    echo.
    echo ERROR: Build failed!
    echo Please check the error messages above.
)

pause