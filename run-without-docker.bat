@echo off
echo ========================================
echo ReachInbox Email Aggregator
echo Running WITHOUT Docker
echo ========================================
echo.
echo IMPORTANT: You need to have Elasticsearch and PostgreSQL running manually!
echo.
echo Before running this script, make sure:
echo 1. Elasticsearch is running on http://localhost:9200
echo 2. PostgreSQL is running with database 'email_aggregator'
echo 3. pgvector extension is installed
echo.
pause

echo.
echo Installing dependencies...
call npm install

if errorlevel 1 (
    echo ERROR: npm install failed!
    pause
    exit /b 1
)

echo.
echo Building project...
call npm run build

if errorlevel 1 (
    echo ERROR: Build failed!
    pause
    exit /b 1
)

echo.
echo Starting server...
echo Make sure Elasticsearch and PostgreSQL are running!
echo.
call npm start

pause


