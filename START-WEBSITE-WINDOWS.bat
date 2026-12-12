@echo off
setlocal
cd /d "%~dp0"

echo ===============================================
echo       GLOBAL DEFENCE & GEOPOLITICS ATLAS
echo ===============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 22 or newer is required.
  echo Install it from https://nodejs.org/ and run this file again.
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo npm was not found. Reinstall Node.js with npm included.
  pause
  exit /b 1
)

if not exist node_modules (
  echo Installing website dependencies. This needs an internet connection...
  call npm install
  if errorlevel 1 (
    echo.
    echo Dependency installation failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
)

echo.
echo Starting the website at http://localhost:3000
start "Global Defence Atlas" http://localhost:3000
call npm run dev
pause
