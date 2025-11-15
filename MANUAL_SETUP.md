# Manual Setup Guide (Without Docker)

If you cannot use Docker, follow this guide to set up the services manually.

## Prerequisites

- Node.js 18+
- PostgreSQL 16+ with pgvector extension
- Elasticsearch 8.11.0

## Step 1: Install PostgreSQL

1. **Download PostgreSQL**
   - Visit: https://www.postgresql.org/download/windows/
   - Download and install PostgreSQL 16

2. **Install pgvector Extension**
   ```bash
   # Download pgvector from: https://github.com/pgvector/pgvector/releases
   # Or use the pre-built Windows binaries
   ```

   Or use SQL:
   ```sql
   -- Connect to PostgreSQL as superuser
   CREATE EXTENSION IF NOT EXISTS vector;
   ```

3. **Create Database**
   ```sql
   CREATE DATABASE email_aggregator;
   CREATE USER emailuser WITH PASSWORD 'emailpass';
   GRANT ALL PRIVILEGES ON DATABASE email_aggregator TO emailuser;
   ```

## Step 2: Install Elasticsearch

1. **Download Elasticsearch**
   - Visit: https://www.elastic.co/downloads/elasticsearch
   - Download Elasticsearch 8.11.0 for Windows
   - Extract to a folder (e.g., `C:\elasticsearch`)

2. **Configure Elasticsearch**
   - Edit `config/elasticsearch.yml`:
     ```yaml
     discovery.type: single-node
     xpack.security.enabled: false
     ```

3. **Start Elasticsearch**
   ```bash
   # Navigate to Elasticsearch directory
   cd C:\elasticsearch
   bin\elasticsearch.bat
   ```

4. **Verify Elasticsearch is Running**
   ```bash
   curl http://localhost:9200
   ```

## Step 3: Configure Environment

Update your `.env` file:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Elasticsearch Configuration
ELASTICSEARCH_NODE=http://localhost:9200
ELASTICSEARCH_INDEX=emails

# OpenAI Configuration (REQUIRED)
OPENAI_API_KEY=sk-your-openai-api-key-here

# Slack Configuration (Optional)
SLACK_BOT_TOKEN=
SLACK_CHANNEL_ID=

# Webhook Configuration (Optional)
WEBHOOK_URL=

# Database Configuration
DATABASE_URL=postgresql://emailuser:emailpass@localhost:5432/email_aggregator

# IMAP Accounts (REQUIRED - minimum 2 accounts)
IMAP_ACCOUNTS=user1@gmail.com:password1:imap.gmail.com:993,user2@gmail.com:password2:imap.gmail.com:993
```

## Step 4: Install and Run

```bash
# Install dependencies
npm install

# Build project
npm run build

# Start server
npm start
```

## Alternative: Use Docker Desktop

If possible, we recommend using Docker Desktop as it's easier:

1. Download from: https://www.docker.com/products/docker-desktop/
2. Install and start Docker Desktop
3. Run: `docker compose up -d` (or `docker-compose up -d`)

See `DOCKER_SETUP.md` for detailed Docker installation instructions.


