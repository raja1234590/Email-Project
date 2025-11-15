# Quick Fix: Docker Not Found

## Problem
```
bash: docker-compose: command not found
```

## Solution Options

### ✅ Option 1: Install Docker Desktop (Easiest)

1. **Download Docker Desktop for Windows:**
   - Go to: https://www.docker.com/products/docker-desktop/
   - Click "Download for Windows"
   - Run the installer

2. **Install and Start:**
   - Follow the installation wizard
   - Restart your computer if asked
   - Launch "Docker Desktop" from Start menu
   - Wait for it to start (green icon in system tray)

3. **Try Again:**
   ```bash
   # Try the new syntax first (Docker Compose V2)
   docker compose up -d
   
   # Or the old syntax
   docker-compose up -d
   ```

### Option 2: Manual Setup (No Docker)

If you can't install Docker, you need to set up Elasticsearch and PostgreSQL manually:

1. **Install PostgreSQL 16:**
   - Download: https://www.postgresql.org/download/windows/
   - Install and create database: `email_aggregator`
   - Install pgvector extension

2. **Install Elasticsearch 8.11.0:**
   - Download: https://www.elastic.co/downloads/elasticsearch
   - Extract and run: `bin\elasticsearch.bat`

3. **Update .env:**
   ```env
   ELASTICSEARCH_NODE=http://localhost:9200
   DATABASE_URL=postgresql://postgres:your-password@localhost:5432/email_aggregator
   ```

See `MANUAL_SETUP.md` for detailed instructions.

### Option 3: Use Cloud Services (Alternative)

You can use cloud-hosted services instead:

- **Elasticsearch:** Use Elastic Cloud or AWS Elasticsearch
- **PostgreSQL:** Use AWS RDS, Azure Database, or Heroku Postgres

Update `.env` with cloud service URLs.

## Recommended: Install Docker Desktop

Docker Desktop is the easiest way. It includes:
- Docker Engine
- Docker Compose
- Easy management via GUI

**Download:** https://www.docker.com/products/docker-desktop/

After installation, restart your terminal and try:
```bash
docker compose up -d
```


