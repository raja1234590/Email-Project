# ✅ How to Run the Project - Complete Guide

## Prerequisites Check

Before starting, make sure:
- ✅ Docker Desktop is running (whale icon in system tray)
- ✅ Node.js and npm are installed
- ✅ You have OpenAI API key
- ✅ You have at least 2 email accounts for IMAP

---

## Step-by-Step Instructions

### Step 1: Start Docker Services

Open terminal in the project directory:

```bash
# Start Elasticsearch and PostgreSQL
docker compose up -d
```

**If you get image pull errors**, try:
```bash
# Pull images separately
docker pull docker.elastic.co/elasticsearch/elasticsearch:8.11.0
docker pull pgvector/pgvector:pg16

# Then start services
docker compose up -d
```

**Wait 30-60 seconds** for services to start.

### Step 2: Verify Services Are Running

```bash
# Check Docker containers
docker ps

# Should show 2 containers:
# - email-aggregator-elasticsearch
# - email-aggregator-postgres

# Test connections
npm run check-services
```

Both should show ✅ if working correctly.

### Step 3: Configure .env File

Edit the `.env` file and add:

**1. OpenAI API Key:**
```env
OPENAI_API_KEY=sk-your-actual-openai-key-here
```
Get it from: https://platform.openai.com/api-keys

**2. IMAP Email Accounts:**
```env
IMAP_ACCOUNTS=email1:password1:imap.gmail.com:993,email2:password2:imap.gmail.com:993
```

**For Gmail:**
- Enable 2-Factor Authentication
- Create App Password: https://myaccount.google.com/apppasswords
- Use App Password (not regular password)
- Format: `email:app-password:imap.gmail.com:993`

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
IDLE mode set up for email1@gmail.com
...
```

### Step 6: Access the Frontend

Open your browser:
```
http://localhost:3000
```

---

## Quick Commands Reference

```bash
# Start Docker services
docker compose up -d

# Check if services are running
docker ps
npm run check-services

# View logs
docker compose logs -f

# Stop services
docker compose down

# Restart services
docker compose restart

# Build project
npm run build

# Start server
npm start

# Development mode (auto-reload)
npm run dev
```

---

## Troubleshooting

### Docker Images Won't Pull

**Error:** `unexpected end of JSON input`

**Solutions:**
1. Check internet connection
2. Restart Docker Desktop
3. Try pulling images separately:
   ```bash
   docker pull docker.elastic.co/elasticsearch/elasticsearch:8.11.0
   docker pull pgvector/pgvector:pg16
   ```
4. Check Docker Desktop settings → Resources → Network

### Services Won't Start

**Check:**
- Docker Desktop is running
- No other services using ports 9200 or 5432
- Docker has enough resources allocated

**Fix:**
```bash
# Check what's using the ports
netstat -ano | findstr :9200
netstat -ano | findstr :5432

# Stop conflicting services or change ports in docker-compose.yml
```

### Connection Refused

**If `npm run check-services` shows errors:**
- Wait 30-60 seconds after `docker compose up -d`
- Check Docker containers: `docker ps`
- Check logs: `docker compose logs`

---

## Testing the Application

### 1. Test API Endpoints

```bash
# Health check
curl http://localhost:3000/health

# Search emails
curl http://localhost:3000/api/emails/search

# List accounts
curl http://localhost:3000/api/emails/accounts/list
```

### 2. Add Product Agenda

```bash
curl -X POST http://localhost:3000/api/agenda \
  -H "Content-Type: application/json" \
  -d "{\"content\": \"I am applying for a job position. If the lead is interested, share the meeting booking link: https://cal.com/example\"}"
```

### 3. Send Test Emails

- Send emails to your configured IMAP accounts
- They should appear in real-time on the frontend
- Check if AI categorization works

---

## What Each Service Does

- **Elasticsearch:** Stores and searches emails
- **PostgreSQL + pgvector:** Stores product agenda for AI reply suggestions
- **Node.js Server:** Main application (email sync, AI categorization, API)
- **Frontend:** Web UI at http://localhost:3000

---

## Complete Workflow

1. ✅ `docker compose up -d` - Start Docker services
2. ✅ `docker ps` - Verify containers running
3. ✅ Edit `.env` - Add OpenAI key and IMAP accounts
4. ✅ `npm run build` - Build TypeScript
5. ✅ `npm start` - Start server
6. ✅ Open http://localhost:3000 - Access frontend
7. ✅ Test with Postman or send test emails

---

## Need Help?

- **Docker issues:** See `DOCKER_TROUBLESHOOTING.md`
- **Configuration:** See `HOW_TO_RUN_DOCKER.md`
- **Features:** See `FEATURES.md`
- **Cloud setup:** See `CLOUD_SETUP.md` (alternative if Docker doesn't work)

---

**You're all set! Just follow the steps above and you'll be running in no time! 🚀**

