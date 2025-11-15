# Fix Docker Image Pull Issues

## Problem: "unexpected end of JSON input"

This error usually means:
1. Network connectivity issue
2. Docker daemon issue
3. Registry connection problem

## Solutions to Try

### Solution 1: Restart Docker Desktop

1. **Quit Docker Desktop** completely
2. **Wait 10 seconds**
3. **Launch Docker Desktop** again
4. **Wait 1-2 minutes** for it to fully start
5. **Try again:**
   ```bash
   docker compose up -d
   ```

### Solution 2: Use Standard PostgreSQL (Without pgvector)

I've updated `docker-compose.yml` to use standard PostgreSQL. The application will work but **AI reply suggestions won't work** without pgvector.

**To use this:**
```bash
docker compose up -d
```

**Note:** Vector search (AI reply suggestions) requires pgvector. If you need it:
- Try manually installing pgvector later
- Or use Supabase (cloud) which has pgvector built-in

### Solution 3: Pull Images Manually

Try pulling images one by one:

```bash
# Clear Docker cache
docker system prune -f

# Pull Elasticsearch
docker pull docker.elastic.co/elasticsearch/elasticsearch:8.11.0

# Pull PostgreSQL
docker pull postgres:16-alpine

# Then start services
docker compose up -d
```

### Solution 4: Check Docker Settings

1. **Open Docker Desktop**
2. **Go to Settings** → **Resources** → **Network**
3. **Enable/Check:**
   - "Use Docker Desktop's built-in VPN"
   - Or disable if causing issues

### Solution 5: Use Alternative Registry

If registry is blocked, try:
```bash
# Use Docker Hub mirror or proxy if available
# Or configure Docker to use different registry
```

---

## Workaround: Use Standard PostgreSQL

I've updated the docker-compose.yml to use `postgres:16-alpine` instead of pgvector image.

**This means:**
- ✅ Database will work
- ✅ Email storage will work
- ✅ Search will work (Elasticsearch)
- ❌ AI reply suggestions won't work (requires pgvector)

**To enable pgvector later:**
1. Use Supabase (cloud) - has pgvector built-in
2. Or manually compile pgvector in the container
3. Or use a different pgvector image that works

---

## Test Current Setup

After `docker compose up -d`:

```bash
# Check containers
docker ps

# Should show:
# - email-aggregator-elasticsearch
# - email-aggregator-postgres

# Test connections
npm run check-services
```

---

## If Still Not Working

**Use Cloud Services Instead:**
- See `START_HERE_CLOUD.md` for Supabase + Elastic Cloud setup
- No Docker needed!
- Everything works including pgvector

