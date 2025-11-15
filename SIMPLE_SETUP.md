# Simple Setup Without Docker

## Quick Start Guide

### What You Need to Install:

1. **PostgreSQL 16** (for database)
2. **Elasticsearch 8.11.0** (for email search)

---

## Step 1: Install PostgreSQL (5 minutes)

### Download and Install:

1. **Download:** https://www.postgresql.org/download/windows/
   - Click "Download the installer"
   - Choose PostgreSQL 16

2. **Install:**
   - Run installer
   - **Remember the password** you set for `postgres` user
   - Use default port: **5432**

3. **Create Database:**
   - Open **pgAdmin 4** (comes with PostgreSQL)
   - Right-click "Databases" → Create → Database
   - Name: `email_aggregator`
   - Click Save

4. **Set up pgvector (Simple):**
   - We'll handle this later if needed
   - For now, create the database first

---

## Step 2: Install Elasticsearch (10 minutes)

### Download:

1. **Download:** https://www.elastic.co/downloads/elasticsearch
   - Choose **Elasticsearch 8.11.0**
   - Select **Windows ZIP**

2. **Extract:**
   - Extract to `C:\elasticsearch-8.11.0`
   - Avoid spaces in path

3. **Configure:**
   - Open: `C:\elasticsearch-8.11.0\config\elasticsearch.yml`
   - Add these lines:
     ```yaml
     discovery.type: single-node
     xpack.security.enabled: false
     ```

4. **Start Elasticsearch:**
   - Open Command Prompt (as Administrator)
   - Navigate: `cd C:\elasticsearch-8.11.0`
   - Run: `bin\elasticsearch.bat`
   - **Keep this window open!**

5. **Test:**
   - Open browser: http://localhost:9200
   - Should see JSON response

---

## Step 3: Update .env File

Create/update `.env` file:

```env
PORT=3000
NODE_ENV=development

ELASTICSEARCH_NODE=http://localhost:9200
ELASTICSEARCH_INDEX=emails

OPENAI_API_KEY=sk-your-openai-key-here

DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/email_aggregator

IMAP_ACCOUNTS=email1:pass1:imap.gmail.com:993,email2:pass2:imap.gmail.com:993
```

**Replace:**
- `YOUR_PASSWORD` with your PostgreSQL password
- `sk-your-openai-key-here` with your OpenAI API key
- `IMAP_ACCOUNTS` with your email accounts

---

## Step 4: Test and Run

```bash
# Check if services are running
npm run check-services

# Build project
npm run build

# Start server
npm start
```

---

## What to Keep Running:

1. **Elasticsearch terminal** (where you ran `elasticsearch.bat`)
2. **PostgreSQL** (runs as Windows service - automatic)
3. **Your Node.js app** (`npm start`)

---

## Need Help?

If you get stuck:
1. Check `SETUP_WITHOUT_DOCKER.md` for detailed instructions
2. Verify services are running:
   - Elasticsearch: http://localhost:9200
   - PostgreSQL: Check Windows Services

Let me know which step you need help with!


