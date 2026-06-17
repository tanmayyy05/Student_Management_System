Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

Write-Host "Installing backend dependencies"
Push-Location "$PSScriptRoot\..\backend"
npm install
Pop-Location

Write-Host "Installing frontend dependencies"
Push-Location "$PSScriptRoot\..\frontend"
npm install
Pop-Location

Write-Host "Setup complete"
