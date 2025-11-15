# Docker Troubleshooting - API Error

## Error Message
```
request returned 500 Internal Server Error for API route...dockerDesktopLinuxEngine
```

## What This Means
Docker Desktop is installed but **not fully running** or **not ready yet**.

## Solutions

### Solution 1: Start Docker Desktop (Most Common Fix)

1. **Launch Docker Desktop:**
   - Find "Docker Desktop" in Windows Start menu
   - Click to launch it
   - **Wait 1-2 minutes** for it to fully start

2. **Check Docker Desktop Status:**
   - Look for the whale icon in your system tray (bottom right)
   - It should be **steady/green**, not animated
   - Hover over it - it should say "Docker Desktop is running"

3. **Wait for Startup:**
   - Docker Desktop can take 1-2 minutes to fully start
   - You'll see "Docker Desktop is running" in the window

4. **Try Again:**
   ```bash
   docker ps
   ```

### Solution 2: Restart Docker Desktop

1. **Close Docker Desktop:**
   - Right-click whale icon in system tray
   - Click "Quit Docker Desktop"

2. **Wait 10 seconds**

3. **Start Docker Desktop again:**
   - Launch from Start menu
   - Wait for it to start

4. **Try Again:**
   ```bash
   docker ps
   ```

### Solution 3: Check Docker Desktop Settings

1. **Open Docker Desktop**
2. **Go to Settings** (gear icon)
3. **General tab:**
   - Make sure "Use the WSL 2 based engine" is checked (if available)
4. **Apply & Restart**

### Solution 4: Restart Your Computer

Sometimes a full restart helps:

1. **Restart your computer**
2. **After restart, launch Docker Desktop**
3. **Wait for it to start**
4. **Try `docker ps` again**

### Solution 5: Check Windows WSL 2

If WSL 2 is required:

1. **Open PowerShell as Administrator**
2. **Run:**
   ```powershell
   wsl --install
   ```
3. **Restart computer**
4. **Launch Docker Desktop**

## How to Know Docker Desktop is Ready

✅ **Ready:**
- Whale icon is steady (not animated) in system tray
- Docker Desktop window shows "Docker Desktop is running"
- `docker ps` works without errors

❌ **Not Ready:**
- Whale icon is animated/flashing
- Error messages when running `docker ps`
- Docker Desktop shows "starting" or "stopping"

## Quick Check Commands

```bash
# Check Docker version (should work if Docker is running)
docker --version

# Check if Docker daemon is accessible (this will fail if not ready)
docker ps

# Check Docker info (more detailed)
docker info
```

## Most Likely Solution

**Just start Docker Desktop and wait 1-2 minutes!**

1. Launch Docker Desktop from Start menu
2. Wait until the whale icon is steady
3. Run `docker ps` again


