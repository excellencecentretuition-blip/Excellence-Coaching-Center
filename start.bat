@echo off
echo ========================================
echo   Excellence Tuition Centre LMS
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not found in PATH!
    echo.
    echo Please make sure Node.js is installed and added to your PATH.
    echo Download from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo [INFO] Node.js found!
node --version
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm is not found in PATH!
    echo.
    echo Please restart your computer after installing Node.js
    echo or add Node.js to your PATH manually.
    echo.
    pause
    exit /b 1
)

echo [INFO] npm found!
npm --version
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo [INFO] Installing dependencies for the first time...
    echo This may take a few minutes. Please wait...
    echo.
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo [ERROR] Failed to install dependencies!
        echo.
        pause
        exit /b 1
    )
    echo.
    echo [SUCCESS] Dependencies installed successfully!
    echo.
) else (
    echo [INFO] Dependencies already installed.
    echo.
)

echo [INFO] Starting React development server...
echo.
echo The app will open in your browser at http://localhost:3000
echo.
echo Press Ctrl+C to stop the server.
echo ========================================
echo.

REM Start the development server
call npm run dev

pause


