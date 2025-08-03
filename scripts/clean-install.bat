@echo off
echo 🧹 Clean Installation Script for Website Idea Generator...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js v18 or higher.
    pause
    exit /b 1
)

echo ✅ Node.js version: 
node --version

REM Clean npm cache
echo 🧹 Cleaning npm cache...
call npm cache clean --force

REM Remove existing node_modules and package-lock files
echo 🗑️ Removing existing node_modules and lock files...
if exist "node_modules" rmdir /s /q "node_modules"
if exist "package-lock.json" del "package-lock.json"
if exist "frontend\node_modules" rmdir /s /q "frontend\node_modules"
if exist "frontend\package-lock.json" del "frontend\package-lock.json"
if exist "backend\node_modules" rmdir /s /q "backend\node_modules"
if exist "backend\package-lock.json" del "backend\package-lock.json"

REM Install root dependencies
echo 📦 Installing root dependencies...
call npm install

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd frontend
call npm install
cd ..

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
call npm install
cd ..

REM Create environment file if it doesn't exist
if not exist "backend\.env" (
    echo 📝 Creating environment file...
    copy backend\env.example backend\.env
    echo ✅ Environment file created. Please edit backend\.env with your MongoDB connection string.
) else (
    echo ✅ Environment file already exists.
)

echo.
echo 🎉 Clean installation complete!
echo.
echo To start the application:
echo   npm run dev
echo.
echo Frontend will be available at: http://localhost:3000
echo Backend API will be available at: http://localhost:3001
pause 