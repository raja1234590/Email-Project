# Fix Docker Registry Connection Issues

## Problem: "unexpected end of JSON input" when pulling images

This error means Docker cannot connect to the registry to pull images.

## Quick Fixes (Try in Order)

### Fix 1: Restart Docker Desktop

1. **Completely quit Docker Desktop:**
   - Right-click whale icon → "Quit Docker Desktop"
   - Wait 10 seconds

2. **Restart Docker Desktop:**
   - Launch from Start menu
   - **Wait 2-3 minutes** for it to fully start
   - Make sure it says "Docker Desktop is running"

3. **Try again:**
   ```bash
   docker compose up -d
   ```

### Fix 2: Check Docker Desktop Settings

1. **Open Docker Desktop**
2. **Go to Settings** (gear icon)
3. **Resources → Network:**
   - Try toggling "Use Docker Desktop's built-in VPN"
   - Or try disabling if enabled

4. **Docker Engine:**
   - Check if there are any registry mirrors configured
   - Try resetting to defaults

5. **Apply & Restart**

### Fix 3: Clear Docker Cache and Restart

```bash
# Stop all containers
docker compose down

# Clear Docker cache
docker system prune -a -f

# Restart Docker Desktop (manually)
# Then try again
docker compose up -d
```

### Fix 4: Check Network/Proxy

If you're behind a corporate proxy or firewall:

1. **Docker Desktop → Settings → Resources → Proxies**
2. **Configure proxy settings** if needed
3. **Restart Docker Desktop**

### Fix 5: Test Registry Connection

```bash
# Test Docker Hub connection
docker pull hello-world

# If this fails, Docker registry is blocked
# Try using a VPN or check network settings
```

### Fix 6: Use Alternative: Cloud Services

If Docker keeps having issues, use cloud services instead:

**No Docker needed!**

1. **Supabase** (PostgreSQL with pgvector) - FREE
   - Already have connection string
   - Just resume the project

2. **Elastic Cloud** (Elasticsearch) - FREE 14-day trial
   - Sign up and get URL

3. **Update .env:**
   ```env
   # Use Supabase (you already have this)
   DATABASE_URL=postgresql://postgres:Gnana123%23@db.pcanwsapwsfbamingqyk.supabase.co:5432/postgres
   
   # Add Elastic Cloud URL
   ELASTICSEARCH_NODE=https://xxxxx.es.cloud.es.io:9243
   ELASTICSEARCH_USERNAME=elastic
   ELASTICSEARCH_PASSWORD=your-password
   ```

See `START_HERE_CLOUD.md` for detailed cloud setup.

---

## Recommended: Restart Docker Desktop

**Most common fix:**

1. **Quit Docker Desktop** (right-click tray icon → Quit)
2. **Wait 30 seconds**
3. **Launch Docker Desktop** from Start menu
4. **Wait 2-3 minutes** (be patient!)
5. **Make sure it shows "Docker Desktop is running"**
6. **Try:**
   ```bash
   docker compose up -d
   ```

---

## If Nothing Works

**Use Cloud Services** - It's actually easier:
- ✅ No Docker issues
- ✅ No local installation
- ✅ Everything works
- ✅ FREE tiers available

See `START_HERE_CLOUD.md` for cloud setup guide.

