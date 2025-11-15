docker pull docker.elastic.co/elasticsearch/elasticsearch:8.11.0curl -v https://docker.elastic.co/v2/elasticsearch/elasticsearch/manifests/8.11.0docker pull docker.elastic.co/elasticsearch/elasticsearch:8.11.0docker system prune --all --volumes --force# 🔧 Fix Docker Registry Connection Issue

## Problem: "unexpected end of JSON input"

This means Docker **cannot connect to the registry** to pull images. This is a **Docker Desktop network/registry issue**, not your code.

## ✅ Solution 1: Restart Docker Desktop (Most Common Fix)

1. **Completely Quit Docker Desktop:**
   - Right-click whale icon in system tray
   - Click "Quit Docker Desktop"
   - Wait 30 seconds

2. **Restart Docker Desktop:**
   - Launch from Start menu
   - **Wait 3-5 minutes** for it to fully start
   - Make sure it shows "Docker Desktop is running"

3. **Test Registry:**
   ```bash
   docker pull hello-world
   ```
   If this works, registry is fixed!

4. **Then try:**
   ```bash
   docker compose up -d
   ```

---

## ✅ Solution 2: Fix Docker Desktop Settings

1. **Open Docker Desktop**
2. **Settings** → **Docker Engine**
3. **Add/Update this configuration:**
   ```json
   {
     "registry-mirrors": [],
     "insecure-registries": [],
     "dns": ["8.8.8.8", "8.8.4.4"]
   }
   ```
4. **Click "Apply & Restart"**
5. **Wait for Docker to restart**
6. **Try again:**
   ```bash
   docker compose up -d
   ```

---

## ✅ Solution 3: Use Different DNS

1. **Docker Desktop** → **Settings** → **Resources** → **Network**
2. **Try toggling:**
   - "Use Docker Desktop's built-in VPN" (enable/disable)
3. **Apply & Restart**

---

## ✅ Solution 4: Check Windows Network

1. **Check if you're behind a proxy/firewall**
2. **Docker Desktop** → **Settings** → **Resources** → **Proxies**
3. **Configure proxy if needed**
4. **Restart Docker Desktop**

---

## ✅ Solution 5: Use Alternative Registry Mirror

If Docker Hub is blocked, try a mirror:

1. **Docker Desktop** → **Settings** → **Docker Engine**
2. **Add:**
   ```json
   {
     "registry-mirrors": [
       "https://docker.mirrors.ustc.edu.cn"
     ]
   }
   ```
3. **Apply & Restart**

---

## ✅ Solution 6: Pull Images Manually First

Sometimes pulling individually works:

```bash
# Test basic pull
docker pull hello-world

# If that works, try Elasticsearch
docker pull elasticsearch:8.11.0

# Then start services
docker compose up -d
```

---

## 🎯 Quick Test

Run this to test Docker registry:

```bash
# Test 1: Basic Docker
docker --version

# Test 2: Registry connection
docker pull hello-world

# Test 3: If hello-world works, try Elasticsearch
docker pull elasticsearch:8.11.0
```

**If hello-world fails**, Docker registry is completely blocked - need to fix Docker Desktop network settings.

**If hello-world works but Elasticsearch fails**, it's an Elasticsearch-specific issue.

---

## 💡 Most Likely Fix

**Just restart Docker Desktop completely:**

1. Quit Docker Desktop (right-click tray icon)
2. Wait 30 seconds
3. Launch Docker Desktop
4. Wait 3-5 minutes
5. Test: `docker pull hello-world`
6. If works: `docker compose up -d`

**This fixes 90% of registry issues!**

---

## 🆘 If Nothing Works

The issue is with **Docker Desktop's network/registry connection**, not your code or setup.

**Options:**
1. Reinstall Docker Desktop
2. Check Windows network/firewall settings
3. Contact IT if on corporate network
4. Use a different network/VPN

**Your code is fine - it's just Docker Desktop having registry connection issues.**

