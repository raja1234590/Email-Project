# 🚀 How to Run the Project with Docker

## Quick Start Guide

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

# Or test connections
npm run check-services
```

### Step 3: Configure .env File

Edit `.env` file and add:

```env
# OpenAI API Key (REQUIRED)
OPENAI_API_KEY=sk-your-openai-api-key-here

# IMAP Accounts (REQUIRED - minimum 2)
IMAP_ACCOUNTS=email1:password1:imap.gmail.com:993,email2:password2:imap.gmail.com:993
```

**Get OpenAI API Key:**
- Go to: https://platform.openai.com/api-keys
- Create a new API key
- Copy it to `.env` file

**IMAP Accounts Setup:**
- For Gmail: Enable 2FA → Create App Password → Use in IMAP_ACCOUNTS
- Format: `email:password:host:port` (comma-separated for multiple)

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
Connected to IMAP: ...
Elasticsearch initialized
Vector database initialized
```

### Step 6: Open the Frontend

Open your browser:
```
http://localhost:3000
```

---

## 📋 Complete Checklist

- [ ] Docker Desktop is running
- [ ] `docker compose up -d` executed
- [ ] Services are running (`docker ps`)
- [ ] `.env` file configured with:
  - [ ] OPENAI_API_KEY
  - [ ] IMAP_ACCOUNTS (at least 2 accounts)
- [ ] `npm run build` completed
- [ ] `npm start` - server is running
- [ ] Frontend accessible at http://localhost:3000

---

## 🛠️ Common Commands

### Start Services
```bash
docker compose up -d
```

### Stop Services
```bash
docker compose down
```

### View Logs
```bash
# All services
docker compose logs -f

# Specific service
docker compose logs -f elasticsearch
docker compose logs -f postgres
```

### Restart Services
```bash
docker compose restart
```

### Check Service Status
```bash
docker ps
npm run check-services
```

### Stop and Remove Everything
```bash
docker compose down -v
```

---

## 🐛 Troubleshooting

### Services Won't Start
```bash
# Check Docker Desktop is running
# Restart Docker Desktop if needed

# Try pulling images again
docker compose pull

# Start services
docker compose up -d
```

### Port Already in Use
If ports 9200 or 5432 are already in use, change them in `docker-compose.yml`:
```yaml
ports:
  - "9201:9200"  # Change first number
```

### Check Service Logs
```bash
docker compose logs elasticsearch
docker compose logs postgres
```

---

## ✅ What's Already Configured

✅ `.env` file set up for Docker
✅ Docker compose file configured
✅ Elasticsearch on port 9200
✅ PostgreSQL on port 5432 (with pgvector)
✅ All environment variables ready

**You just need to add:**
- OpenAI API Key
- IMAP Email Accounts

---

## 🎯 Next Steps After Starting

1. **Add Product Agenda** (for AI reply suggestions):
   ```bash
   curl -X POST http://localhost:3000/api/agenda \
     -H "Content-Type: application/json" \
     -d "{\"content\": \"I am applying for a job position. If the lead is interested, share the meeting booking link: https://cal.com/example\"}"
   ```

2. **Test with Postman:**
   - Import `postman_collection.json`
   - Test all endpoints

3. **Send Test Emails:**
   - Send emails to your configured IMAP accounts
   - They should appear in real-time on the frontend

---

## 📚 Full Documentation

- `README.md` - Complete project documentation
- `HOW_TO_RUN.md` - Detailed run instructions
- `FEATURES.md` - All implemented features

