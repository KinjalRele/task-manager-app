#!/bin/bash

# Task Manager - Quick Start Script

echo "🚀 Starting Task Manager Application"
echo ""

# Check if we're in the right directory
if [ ! -d "backend" ] || [ ! -d "frontend" ]; then
    echo "❌ Error: Please run this script from the task-manager-app root directory"
    exit 1
fi

# Function to check if port is in use
check_port() {
    lsof -i :$1 > /dev/null 2>&1
    return $?
}

# Check ports
if check_port 8080; then
    echo "⚠️  Port 8080 is already in use. Stop the other process or change the port."
    exit 1
fi

if check_port 4200; then
    echo "⚠️  Port 4200 is already in use. Stop the other process or change the port."
    exit 1
fi

echo "Step 1️⃣  - Starting Backend (Spring Boot)"
echo "================================================"
echo "Building and running backend on http://localhost:8080"
echo ""

# Try to find Maven executable
if command -v mvn &> /dev/null; then
    echo "STARTING BACKEND USING MAVEN"
    cd backend
    mvn clean spring-boot:run &
    BACKEND_PID=$!
    cd ..
elif command -v ./mvnw &> /dev/null; then
    echo "STARTING BACKEND USING MVMW"
    cd backend
    ./mvnw clean spring-boot:run &
    BACKEND_PID=$!
    cd ..
else
    echo "❌ Maven not found. Please install Maven:"
    echo "   macOS: brew install maven"
    echo "   Or visit: https://maven.apache.org/download.cgi"
    exit 1
fi

# Wait for backend to start
sleep 5

echo ""
echo "Step 2️⃣  - Starting Frontend (Angular)"
echo "================================================"
echo "Installing dependencies and running frontend on http://localhost:4200"
echo ""

cd frontend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "STARTING FRONTEND - Installing npm dependencies..."
    echo "Installing npm dependencies..."
    npm install
fi

npm start &
FRONTEND_PID=$!

cd ..

echo ""
echo "✅ Both applications are starting!"
echo ""
echo "📱 Frontend:  http://localhost:4200"
echo "🔌 Backend:   http://localhost:8080"
echo "💾 H2 Console: http://localhost:8080/h2-console"
echo ""
echo "Press Ctrl+C to stop both applications"
echo ""

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
