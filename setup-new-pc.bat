@echo off
echo 🚀 Fraud Detection System - Quick Setup for Windows
echo ===================================================
echo.

REM Check if Java is installed
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Java 17+ is not installed!
    echo Please install Java 17+ from: https://adoptium.net/
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed!
    echo Please install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Java and Node.js are installed!
echo.

REM Install backend dependencies
echo 📦 Setting up Backend...
echo Installing Gradle dependencies...
call gradlew.bat build -x test
if %errorlevel% neq 0 (
    echo ❌ Backend setup failed!
    pause
    exit /b 1
)

REM Setup frontend
echo.
echo 📦 Setting up Frontend...
cd fraud-detection-ui
echo Installing npm dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ❌ Frontend setup failed!
    pause
    exit /b 1
)
cd ..

echo.
echo ✅ Setup completed successfully!
echo.
echo 🎯 To start the application:
echo.
echo 1. Start Backend:
echo    gradlew.bat bootRun
echo.
echo 2. Start Frontend (in new terminal):
echo    cd fraud-detection-ui
echo    npm run dev
echo.
echo 3. Open browser:
echo    http://localhost:5173
echo.
echo 📖 For detailed instructions, see: DEPLOYMENT_GUIDE.md
echo.
pause