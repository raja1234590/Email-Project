# Docker API Error Fix

## Error Message
```
request returned 500 Internal Server Error for API route...dockerDesktopLinuxEngine
unable to get image 'pgvector/pgvector:pg16'
```

## What This Means
Docker Desktop is installed but **the Docker daemon/engine is not fully ready** or **Docker Desktop is not running**.

## Solutions (Try in Order)

### Solution 1: Start Docker Desktop (Most Common)

1. **Check if Docker Desktop is running:**
   - Look for the whale icon in your system tray (bottom right)
   - If it's not there, Docker Desktop is not running

2. **Start Docker Desktop:**
   - Find "Docker Desktop" in Windows Start menu
   - Click to launch it
   - **WAIT 1-2 minutes** for it to fully start

3. **Wait for Docker Desktop to be Ready:**
   - Watch the Docker Desktop window
   - Wait until it says "Docker Desktop is running"
   - The whale icon should be **steady/green** (not animated)

4. **Verify Docker is Working:**
   ```bash
   docker ps
   ```
   This should work without errors.

5. **Then Try Again:**
   ```bash
   docker compose up -d
   ```

### Solution 2: Restart Docker Desktop

If Docker Desktop is already running but you still get errors:

1. **Quit Docker Desktop:**
   - Right-click the whale icon in system tray
   - Click "Quit Docker Desktop"

2. **Wait 10 seconds**

3. **Start Docker Desktop again:**
   - Launch from Start menu
   - Wait 1-2 minutes for it to start

4. **Try again:**
   ```bash
   docker ps
   docker compose up -d
   ```

### Solution 3: Restart Your Computer

Sometimes after installing Docker, a full restart helps:

1. **Restart your computer**
2. **After restart, launch Docker Desktop**
3. **Wait 1-2 minutes**
4. **Try `docker compose up -d` again**

### Solution 4: Check Docker Desktop Settings

1. **Open Docker Desktop**
2. **Go to Settings** (gear icon)
3. **General tab:**
   - Check "Use the WSL 2 based engine" (if available)
   - Make sure "Start Docker Desktop when you log in" is checked
4. **Click "Apply & Restart"**

### Solution 5: Check WSL 2

If Docker Desktop shows WSL 2 errors:

1. **Open PowerShell as Administrator**
2. **Run:**
   ```powershell
   wsl --install
   ```
3. **Restart computer**
4. **Launch Docker Desktop**

## How to Know Docker Desktop is Ready

✅ **Ready:**
- Whale icon is **steady** (not animated/flashing) in system tray
- Docker Desktop window shows **"Docker Desktop is running"**
- `docker ps` command works without errors
- No error messages when running Docker commands

❌ **Not Ready:**
- Whale icon is animated/flashing
- Docker Desktop shows "starting" or "stopping"
- Error messages like "500 Internal Server Error"
- `docker ps` gives API errors

## Quick Test

Run this to verify Docker is ready:
```bash
docker --version      # Should work
docker ps             # Should show empty list or containers (no errors)
docker info           # Should show Docker system information (no errors)
```

If all three commands work without errors, Docker Desktop is ready!

## After Docker is Ready

Once `docker ps` works without errors:

```bash
# Pull images and start containers
docker compose up -d

# Check if containers are running
docker ps

# You should see:
# - email-aggregator-elasticsearch
# - email-aggregator-postgres
```

## Most Likely Solution

**Just wait for Docker Desktop to fully start!**

1. Launch Docker Desktop from Start menu
2. **Wait 1-2 minutes** (be patient!)
3. Make sure it says "Docker Desktop is running"
4. Then run `docker compose up -d`


