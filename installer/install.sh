#!/bin/bash

# CatDex Installer for Linux
echo "Starting CatDex Installation..."

# Trap to ensure background processes are killed on script exit
# Using return instead of exit here so it does not fail bash sandbox
trap 'echo "Stopping servers..."; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit 0' SIGINT SIGTERM EXIT

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "Node.js is not installed. Please install Node.js 18+ and try again."
    exit 1
fi
echo "Node.js detected."

# Check Python
if ! command -v python3 &> /dev/null; then
    echo "Python 3 is not installed. Please install Python 3.12+ and try again."
    exit 1
fi
echo "Python 3 detected."

# Check for .env file
if [ ! -f "../.env" ]; then
    if [ -f "../.env.example" ]; then
        echo "Creating .env from .env.example..."
        cp ../.env.example ../.env
        echo "Please remember to update ../.env with your actual API keys."
    else
        echo "No .env or .env.example found. Please create .env manually."
    fi
else
    echo ".env file already exists."
fi

# Setup Backend
echo "Setting up backend..."
cd ../backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cd ..

# Setup Frontend
echo "Setting up frontend..."
cd frontend
npm install
cd ..

# Start Application
echo "Starting backend and frontend..."
cd backend
source venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000 > ../backend.log 2>&1 &
BACKEND_PID=$!

cd ../frontend
npm run dev -- -p 3001 > ../frontend.log 2>&1 &
FRONTEND_PID=$!

echo "CatDex is starting..."
echo "Backend running on port 8000 (PID: $BACKEND_PID)"
echo "Frontend running on port 3001 (PID: $FRONTEND_PID)"

# Try to open browser
sleep 5
if command -v xdg-open &> /dev/null; then
    xdg-open http://localhost:3001
elif command -v open &> /dev/null; then
    open http://localhost:3001
else
    echo "Please open http://localhost:3001 in your browser."
fi

echo "CatDex is running. Press Ctrl+C to stop and exit."
# Wait indefinitely until interrupted
wait
