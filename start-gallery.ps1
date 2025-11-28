#!/usr/bin/env pwsh
# Student Projects Gallery Startup Script

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Student Projects Gallery" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Change to project directory
Set-Location -Path "C:\tmp\student-gallery"

# Check if node_modules exists
if (-not (Test-Path ".\node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
}

Write-Host "Starting development server..." -ForegroundColor Green
Write-Host ""
Write-Host "The gallery will open in your browser at http://localhost:3001" -ForegroundColor Cyan
Write-Host ""

# Wait a moment before opening browser
Start-Sleep -Seconds 2

# Open browser
Start-Process "http://localhost:3001"

# Start npm
npm start
