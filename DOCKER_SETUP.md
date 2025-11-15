# Docker Setup Guide

## Installing Docker Desktop on Windows

### Option 1: Install Docker Desktop (Recommended)

1. **Download Docker Desktop for Windows**
   - Visit: https://www.docker.com/products/docker-desktop/
   - Download the installer

2. **Install Docker Desktop**
   - Run the installer
   - Follow the installation wizard
   - Restart your computer if prompted

3. **Start Docker Desktop**
   - Launch Docker Desktop from Start menu
   - Wait for it to start (whale icon in system tray)
   - Make sure it says "Docker Desktop is running"

4. **Verify Installation**
   ```bash
   docker --version
   docker compose version
   ```

### Option 2: Use Docker Compose V2 Syntax

If Docker is installed but `docker-compose` doesn't work, try the newer syntax:

```bash
docker compose up -d
```

(Note: `docker compose` without hyphen - this is Docker Compose V2)

## Alternative: Manual Setup Without Docker

If you cannot install Docker, you can set up Elasticsearch and PostgreSQL manually:

### Manual Elasticsearch Setup

1. **Download Elasticsearch**
   - Visit: https://www.elastic.co/downloads/elasticsearch
   - Download and extract

2. **Run Elasticsearch**
   ```bash
   # Navigate to Elasticsearch directory
   cd elasticsearch-8.11.0
   bin/elasticsearch
   ```

3. **Update .env**
   ```env
   ELASTICSEARCH_NODE=http://localhost:9200
   ```

### Manual PostgreSQL Setup

1. **Install PostgreSQL**
   - Download from: https://www.postgresql.org/download/windows/
   - Install with default settings

2. **Install pgvector Extension**
   ```sql
   -- Connect to PostgreSQL and run:
   CREATE EXTENSION vector;
   ```

3. **Create Database**
   ```sql
   CREATE DATABASE email_aggregator;
   ```

4. **Update .env**
   ```env
   DATABASE_URL=postgresql://postgres:your-password@localhost:5432/email_aggregator
   ```

## Troubleshooting

### Docker Desktop Not Starting

- Check Windows WSL 2 is installed
- Enable virtualization in BIOS
- Check Windows features: Virtual Machine Platform, Windows Subsystem for Linux

### Port Already in Use

If ports 9200 or 5432 are already in use:

1. **Change Elasticsearch port in docker-compose.yml:**
   ```yaml
   ports:
     - "9201:9200"  # Change 9200 to 9201
   ```

2. **Update .env:**
   ```env
   ELASTICSEARCH_NODE=http://localhost:9201
   ```

### Docker Compose Command Not Found

Try these alternatives:

```bash
# Option 1: Use docker compose (V2)
docker compose up -d

# Option 2: Install docker-compose separately
pip install docker-compose

# Option 3: Use full path (if Docker Desktop is installed)
"C:\Program Files\Docker\Docker\resources\bin\docker-compose.exe" up -d
```

## Quick Check Commands

```bash
# Check if Docker is installed
docker --version

# Check if Docker is running
docker ps

# Check Docker Compose version
docker compose version
# or
docker-compose --version
```


