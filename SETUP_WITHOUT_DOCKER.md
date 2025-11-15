# Setup Without Docker - Step by Step

Since Docker has issues, we'll set up Elasticsearch and PostgreSQL manually.

## Prerequisites

You need to install:
1. **Elasticsearch 8.11.0** (for email search)
2. **PostgreSQL 16** with pgvector extension (for vector database)

---

## Step 1: Install PostgreSQL

### Option A: Download PostgreSQL (Recommended)

1. **Download PostgreSQL 16:**
   - Go to: https://www.postgresql.org/download/windows/
   - Click "Download the installer"
   - Download PostgreSQL 16 for Windows x86-64

2. **Install PostgreSQL:**
   - Run the installer
   - Use default port: **5432**
   - Set password for `postgres` user (remember this!)
   - Complete installation

3. **Install pgvector Extension:**
   
   **Windows pgvector Installation:**
   - Download pre-built Windows binaries from: https://github.com/pgvector/pgvector/releases
   - Look for `pgvector-pg16-windows-amd64.zip`
   - Extract and copy `vector.dll` to PostgreSQL's `lib` folder
   - Copy `vector.control` and `vector--*.sql` to PostgreSQL's `share/extension` folder
   
   **OR Use SQL (if you have the extension files):**
   ```sql
   -- Connect to PostgreSQL using pgAdmin or psql
   -- Run this as superuser (postgres user):
   CREATE EXTENSION IF NOT EXISTS vector;
   ```

4. **Create Database:**
   ```sql
   -- Connect to PostgreSQL (using pgAdmin or psql)
   CREATE DATABASE email_aggregator;
   CREATE USER emailuser WITH PASSWORD 'emailpass';
   GRANT ALL PRIVILEGES ON DATABASE email_aggregator TO emailuser;
   \c email_aggregator
   CREATE EXTENSION vector;
   ```

---

## Step 2: Install Elasticsearch

### Download and Install Elasticsearch

1. **Download Elasticsearch:**
   - Go to: https://www.elastic.co/downloads/elasticsearch
   - Download **Elasticsearch 8.11.0** for Windows
   - Choose **ZIP archive** version

2. **Extract Elasticsearch:**
   - Extract to a folder like: `C:\elasticsearch-8.11.0`
   - Avoid spaces in the path

3. **Configure Elasticsearch:**
   - Navigate to: `C:\elasticsearch-8.11.0\config`
   - Open `elasticsearch.yml` in a text editor
   - Add/update these settings:
     ```yaml
     discovery.type: single-node
     xpack.security.enabled: false
     ```

4. **Start Elasticsearch:**
   - Open Command Prompt or PowerShell as Administrator
   - Navigate to Elasticsearch directory:
     ```cmd
     cd C:\elasticsearch-8.11.0
     ```
   - Run:
     ```cmd
     bin\elasticsearch.bat
     ```
   - Wait 30-60 seconds for Elasticsearch to start
   - You should see: "started" message

5. **Verify Elasticsearch is Running:**
   - Open browser and go to: http://localhost:9200
   - You should see JSON with version info

**Note:** Keep this terminal/command prompt window open while using the application!

---

## Step 3: Update .env File

Update your `.env` file with the manual setup configuration:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Elasticsearch Configuration (manual setup)
ELASTICSEARCH_NODE=http://localhost:9200
ELASTICSEARCH_INDEX=emails

# OpenAI Configuration (REQUIRED)
OPENAI_API_KEY=sk-your-openai-api-key-here

# Slack Configuration (Optional - leave empty if not using)
SLACK_BOT_TOKEN=
SLACK_CHANNEL_ID=

# Webhook Configuration (Optional - leave empty if not using)
WEBHOOK_URL=

# Database Configuration (manual PostgreSQL setup)
# Replace 'your-postgres-password' with your actual PostgreSQL password
DATABASE_URL=postgresql://postgres:your-postgres-password@localhost:5432/email_aggregator

# IMAP Accounts (REQUIRED - minimum 2 accounts)
# Format: email:password:host:port
IMAP_ACCOUNTS=user1@gmail.com:password1:imap.gmail.com:993,user2@gmail.com:password2:imap.gmail.com:993
```

**Important:** Update `DATABASE_URL` with your PostgreSQL password!

---

## Step 4: Verify Services Are Running

Run this command to check if services are running:

```bash
npm run check-services
```

This will test:
- ✅ Elasticsearch connection
- ✅ PostgreSQL connection

---

## Step 5: Start the Application

Once both services are running:

```bash
# Install dependencies (if not done)
npm install

# Build the project
npm run build

# Start the server
npm start
```

---

## Quick Checklist

- [ ] PostgreSQL 16 installed
- [ ] pgvector extension installed in PostgreSQL
- [ ] Database `email_aggregator` created
- [ ] Elasticsearch 8.11.0 downloaded and extracted
- [ ] Elasticsearch configured (elasticsearch.yml)
- [ ] Elasticsearch running (`bin\elasticsearch.bat`)
- [ ] Elasticsearch accessible at http://localhost:9200
- [ ] `.env` file updated with correct PostgreSQL password
- [ ] `npm run check-services` passes
- [ ] `npm start` works

---

## Troubleshooting

### PostgreSQL Issues

**Connection Refused:**
- Make sure PostgreSQL service is running
- Check Windows Services: `services.msc` → find "postgresql"

**pgvector Extension Not Found:**
- Download pgvector Windows binaries from GitHub releases
- Copy files to PostgreSQL folders manually
- Or use Docker just for PostgreSQL if possible

### Elasticsearch Issues

**Elasticsearch Won't Start:**
- Make sure Java is installed (Elasticsearch requires Java)
- Check if port 9200 is already in use
- Run as Administrator

**Can't Access http://localhost:9200:**
- Wait 30-60 seconds after starting
- Check Windows Firewall isn't blocking
- Try `curl http://localhost:9200` in terminal

---

## Running the Services

**Keep These Running:**
1. **Elasticsearch** - Keep the terminal window open where you ran `bin\elasticsearch.bat`
2. **PostgreSQL** - Should run as Windows service (runs automatically)
3. **Node.js Application** - Run `npm start` in another terminal

---

## Alternative: Use Docker Just for PostgreSQL

If PostgreSQL setup is too complex, you can:
- Use Docker **only** for PostgreSQL: `docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=emailpass -e POSTGRES_DB=email_aggregator pgvector/pgvector:pg16`
- Install Elasticsearch manually (easier than PostgreSQL)
- This avoids Docker Desktop but uses Docker CLI

Let me know if you need help with any specific step!


