@echo off
echo ==========================================
echo   Portfolio Website - Local Runner (CMD)
echo ==========================================
echo.

:: Check if node_modules exists
if not exist "node_modules\" (
    echo [1/2] node_modules not found. Installing dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo.
        echo ERROR: npm install failed. Please check your internet connection and Node.js installation.
        pause
        exit /b %errorlevel%
    )
) else (
    echo [1/2] node_modules found. Skipping install.
)

echo [2/2] Starting development server...
echo.
echo The website will be available at http://localhost:3000
echo Press Ctrl+C to stop the server.
echo.

call npm run dev
pause
