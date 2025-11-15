@echo off
echo ========================================
echo ReachInbox Setup Check
echo ========================================
echo.

echo Checking Docker installation...
docker --version >nul 2>&1
if %errorlevel% == 0 (
    echo [OK] Docker is installed!
    docker --version
    echo.
    echo Checking Docker Compose...
    docker compose version >nul 2>&1
    if %errorlevel% == 0 (
        echo [OK] Docker Compose is available!
        docker compose version
        echo.
        echo You can proceed with: docker compose up -d
    ) else (
        echo [WARNING] Docker Compose not found
        echo Try: docker-compose --version
    )
) else (
    echo [ERROR] Docker is NOT installed!
    echo.
    echo Please install Docker Desktop:
    echo 1. Go to: https://www.docker.com/products/docker-desktop/
    echo 2. Download and install Docker Desktop
    echo 3. Restart your computer
    echo 4. Start Docker Desktop
    echo 5. Run this script again
    echo.
    echo Or set up services manually (see MANUAL_SETUP.md)
)

echo.
echo Checking Node.js...
node --version >nul 2>&1
if %errorlevel% == 0 (
    echo [OK] Node.js is installed!
    node --version
) else (
    echo [ERROR] Node.js is NOT installed!
    echo Please install Node.js from: https://nodejs.org/
)

echo.
echo Checking npm...
npm --version >nul 2>&1
if %errorlevel% == 0 (
    echo [OK] npm is installed!
    npm --version
) else (
    echo [ERROR] npm is NOT installed!
)

echo.
echo ========================================
echo Check complete!
echo ========================================
pause


