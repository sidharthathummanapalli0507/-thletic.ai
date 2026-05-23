@echo off
echo 🏋️ Starting Athlete Strength Testing App Server...
echo.

REM Check if Python is available
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python is not installed or not in PATH
    echo 💡 Please install Python 3 from https://python.org
    echo 💡 Or use any other local web server
    pause
    exit /b 1
)

REM Start the server
echo 🚀 Starting server...
python server.py

pause
