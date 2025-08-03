@echo off
echo 🚀 Setting up Website Idea Generator...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js v18 or higher.
    pause
    exit /b 1
)

echo ✅ Node.js version: 
node --version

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
echo 🎉 Setup complete!
echo.
echo To start the application:
echo   npm run dev
echo.
echo Or use Docker:
echo   docker-compose up -d
echo.
echo Frontend will be available at: http://localhost:3000
echo Backend API will be available at: http://localhost:3001
pause 