@echo off
REM This script starts the React development server and opens it in the browser
echo.
echo ========================================
echo  Student Projects Gallery
echo ========================================
echo.
echo Starting development server...
echo.

REM Change to project directory
cd /d C:\tmp\student-gallery

REM Start npm server and open browser
start http://localhost:3001
timeout /t 2 /nobreak
npm start

pause
