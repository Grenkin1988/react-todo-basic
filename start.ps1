# Installs dependencies if they are missing, then starts the server and client.
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Error 'Node.js 24 or newer is required: https://nodejs.org'
}

# npm writes this file at the end of a successful install.
if (-not (Test-Path 'node_modules/.package-lock.json')) {
    Write-Host 'Installing dependencies...'
    npm install
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}

Write-Host 'Starting the app at http://127.0.0.1:5173 (press Ctrl+C to stop)'
npm run dev
exit $LASTEXITCODE
