# Start-BrainVault.ps1
# This script starts the BrainVault Backend and Frontend locally without Docker.

$ProjectRoot = Get-Location

# --- 1. SETUP BACKEND ---
Write-Host "--- Setting up Backend ---" -ForegroundColor Cyan
Set-Location "$ProjectRoot\backend"

if (-not (Test-Path "venv")) {
    Write-Host "Creating Virtual Environment..."
    python -m venv venv
}

Write-Host "Installing/Updating Backend Dependencies..."
.\venv\Scripts\python.exe -m pip install -r requirements.txt

# --- 2. SETUP FRONTEND ---
Write-Host "--- Setting up Frontend ---" -ForegroundColor Cyan
Set-Location "$ProjectRoot\frontend"

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing Frontend Dependencies (this may take a minute)..."
    npm install
}

# --- 3. RUN SERVICES ---
Write-Host "`nAll systems ready! Launching services..." -ForegroundColor Green

# Start Backend in a new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; .\venv\Scripts\activate; uvicorn main:app --reload --port 8000" -WindowStyle Normal

# Start Frontend in a new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev" -WindowStyle Normal

Write-Host "`nBackend will run at: http://localhost:8000"
Write-Host "Frontend will run at: http://localhost:5173 (usually)"
Write-Host "Check the new terminal windows for logs."
