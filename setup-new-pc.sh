#!/bin/bash

echo "🚀 Fraud Detection System - Quick Setup for Linux/Mac"
echo "==================================================="
echo

# Check if Java is installed
if ! command -v java &> /dev/null; then
    echo "❌ Java 17+ is not installed!"
    echo "Please install Java 17+ from: https://adoptium.net/"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "Please install Node.js from: https://nodejs.org/"
    exit 1
fi

echo "✅ Java and Node.js are installed!"
echo

# Install backend dependencies
echo "📦 Setting up Backend..."
echo "Installing Gradle dependencies..."
if ! ./gradlew build -x test; then
    echo "❌ Backend setup failed!"
    exit 1
fi

# Setup frontend
echo
echo "📦 Setting up Frontend..."
cd fraud-detection-ui
echo "Installing npm dependencies..."
if ! npm install; then
    echo "❌ Frontend setup failed!"
    exit 1
fi
cd ..

echo
echo "✅ Setup completed successfully!"
echo
echo "🎯 To start the application:"
echo
echo "1. Start Backend:"
echo "   ./gradlew bootRun"
echo
echo "2. Start Frontend (in new terminal):"
echo "   cd fraud-detection-ui"
echo "   npm run dev"
echo
echo "3. Open browser:"
echo "   http://localhost:5173"
echo
echo "📖 For detailed instructions, see: DEPLOYMENT_GUIDE.md"
echo