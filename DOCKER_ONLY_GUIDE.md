# 🐳 Docker Only - Complete Setup Guide

## ✅ Configuration Complete

Everything is now configured for **Docker only**:
- ✅ Elasticsearch - Docker container
- ✅ PostgreSQL - Docker container  
- ✅ No cloud services
- ✅ All local via Docker

---

## 🚀 How to Run (Step by Step)

### Step 1: Start Docker Services

```bash
docker compose up -d
```

**Wait 30-60 seconds** for services to start.

### Step 2: Verify Services Are Running

```bash
# Check Docker containers
docker ps

# You should see:
# - email-aggregator-elasticsearch
# - email-aggregator-postgres

# Test connections
npm run check-services
```

Both should show ✅ if working.

### Step 3: Configure .env File

Edit `.env` file and add:

**1. OpenAI API Key (REQUIRED):**
```env
OPENAI_API_KEY=sk-your-openai-api-key-here
```
Get from: https://platform.openai.com/api-keys

**2. IMAP Email Accounts (REQUIRED - minimum 2):**
```env
IMAP_ACCOUNTS=email1:password1:imap.gmail.com:993,email2:password2:imap.gmail.com:993
```

**For Gmail:**
- Enable 2-Factor Authentication
- Create App Password: https://myaccount.google.com/apppasswords
- Use App Password (not regular password)

### Step 4: Build the Project

```bash
npm run build
```

### Step 5: Start the Server

```bash
npm start
```

You should see:
```
Server running on port 3000
Elasticsearch initialized
Vector database initialized
Connected to IMAP: email1@gmail.com
```

### Step 6: Open Frontend

Browser: **http://localhost:3000**

---

## 📋 Quick Commands

```bash
# Start services
docker compose up -d

# Stop services
docker compose down

# View logs
docker compose logs -f

# Restart services
docker compose restart

# Check services
docker ps
npm run check-services

# Build and start
npm run build
npm start
```

---

## 🛠️ Troubleshooting

### Docker Images Won't Pull

If you get "unexpected end of JSON input":

1. **Restart Docker Desktop:**
   - Quit Docker Desktop completely
   - Wait 10 seconds
   - Launch Docker Desktop again
   - Wait 2-3 minutes for it to fully start

2. **Pull images separately:**
   ```bash
   docker pull docker.elastic.co/elasticsearch/elasticsearch:8.11.0
   docker pull postgres:16-alpine
   docker compose up -d
   ```

3. **Clear Docker cache:**
   ```bash
   docker system prune -f
   docker compose pull
   docker compose up -d
   ```

### Services Won't Start

**Check:**
- Docker Desktop is running (whale icon in tray)
- No other services using ports 9200 or 5432
- Docker has enough resources (Settings → Resources)

**Fix:**
```bash
# Check what's using ports
netstat -ano | findstr :9200
netstat -ano | findstr :5432

# Or restart Docker Desktop
```

### Connection Refused

**Wait 30-60 seconds** after `docker compose up -d` before testing.

**Check logs:**
```bash
docker compose logs elasticsearch
docker compose logs postgres
```

---

## ✅ What's Configured

- ✅ `.env` file - Docker/local configuration
- ✅ `docker-compose.yml` - Elasticsearch + PostgreSQL
- ✅ No cloud services - Everything is local Docker
- ✅ Code updated - Removed cloud authentication

**You just need:**
- Docker Desktop running
- OpenAI API key in `.env`
- IMAP accounts in `.env`

---

## 🎯 Complete Checklist

- [ ] Docker Desktop is running
- [ ] `docker compose up -d` executed
- [ ] Services are running (`docker ps` shows 2 containers)
- [ ] `npm run check-services` shows both ✅
- [ ] `.env` has `OPENAI_API_KEY`
- [ ] `.env` has `IMAP_ACCOUNTS` (at least 2)
- [ ] `npm run build` completed
- [ ] `npm start` - server running
- [ ] Frontend accessible at http://localhost:3000

---

## 🚀 After Everything Works

1. **Add Product Agenda** (for AI reply suggestions):
   ```bash
   curl -X POST http://localhost:3000/api/agenda \
     -H "Content-Type: application/json" \
     -d "{\"content\": \"I am applying for a job position. If the lead is interested, share the meeting booking link: https://cal.com/example\"}"
   ```

2. **Test with Postman:**
   - Import `postman_collection.json`
   - Test all API endpoints

3. **Send Test Emails:**
   - Send emails to your configured IMAP accounts
   - They should appear in real-time on the frontend

---

**Everything is now Docker-only! No cloud services needed.** 🐳✅

