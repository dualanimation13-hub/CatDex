@echo off
echo Starting CatDex Installation...

:: Check Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo Node.js is not installed. Please install Node.js 18+ and try again.
    pause
    goto :eof
)
echo Node.js detected.

:: Check Python
where python >nul 2>nul
if %errorlevel% neq 0 (
    echo Python is not installed. Please install Python 3.12+ and try again.
    pause
    goto :eof
)
echo Python detected.

:: Check for .env file
if not exist "..\.env" (
    if exist "..\.env.example" (
        echo Creating .env from .env.example...
        copy "..\.env.example" "..\.env"
        echo Please remember to update ..\.env with your actual API keys.
    ) else (
        echo No .env or .env.example found. Please create .env manually.
    )
) else (
    echo .env file already exists.
)

:: Setup Backend
echo Setting up backend...
cd ..\backend
python.exe -m venv venv
call venv\Scripts\activate.bat
pip install -r requirements.txt
cd ..

:: Setup Frontend
echo Setting up frontend...
cd frontend
call npm install
cd ..

:: Start Application
echo Starting backend and frontend...
cd backend
start cmd /k "call venv\Scripts\activate.bat && uvicorn main:app --host 0.0.0.0 --port 8000"

cd ..\frontend
start cmd /k "npm run dev -- -p 3001"

echo CatDex is starting...
echo Backend running on port 8000
echo Frontend running on port 3001

:: Open browser
timeout /t 5 >nul
start http://localhost:3001

echo Installation and startup complete!
pause
