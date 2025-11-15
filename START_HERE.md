# 🚀 START HERE - Docker Not Installed

## Current Status: ❌ Docker is NOT installed

You need Docker Desktop to run this project easily. Here's what to do:

## 📥 Install Docker Desktop (Recommended - 10 minutes)

### Step 1: Download
**Go to:** https://www.docker.com/products/docker-desktop/

Click **"Download for Windows"**

### Step 2: Install
1. Run the downloaded installer (`Docker Desktop Installer.exe`)
2. Follow the installation wizard
3. **IMPORTANT:** Restart your computer when prompted

### Step 3: Start Docker Desktop
1. After restart, find **"Docker Desktop"** in Start menu
2. Launch Docker Desktop
3. Wait 1-2 minutes for it to start
4. You'll see a whale icon in your system tray when ready

### Step 4: Verify Installation
Open a **NEW terminal** (Git Bash) and run:
```bash
docker --version
```

You should see: `Docker version ...`

### Step 5: Run the Project
Once Docker is running:
```bash
cd /d/ReachInbox
docker compose up -d
npm install
npm run build
npm start
```

---

## 🔧 Alternative: Manual Setup (No Docker)

If you **cannot install Docker**, you can set up services manually. This is more complex but possible.

### Quick Manual Setup:

1. **Install PostgreSQL 16:**
   - Download: https://www.postgresql.org/download/windows/
   - Install with default settings
   - Create database: `email_aggregator`
   - Run: `CREATE EXTENSION vector;`

2. **Install Elasticsearch 8.11.0:**
   - Download: https://www.elastic.co/downloads/elasticsearch
   - Extract to a folder (e.g., `C:\elasticsearch`)
   - Run: `bin\elasticsearch.bat`

3. **Update `.env` file:**
   ```env
   ELASTICSEARCH_NODE=http://localhost:9200
   DATABASE_URL=postgresql://postgres:your-password@localhost:5432/email_aggregator
   ```

4. **Check services are running:**
   ```bash
   npm install
   npm run check-services
   ```

5. **Continue:**
   ```bash
   npm run build
   npm start
   ```

**See `MANUAL_SETUP.md` for detailed manual setup.**

---

## ⚡ Which Option Should You Choose?

### ✅ Choose Docker Desktop if:
- You can install software on your computer
- You want the easiest setup (recommended)
- You have ~2GB disk space available

### ⚠️ Choose Manual Setup if:
- You cannot install Docker Desktop
- You already have PostgreSQL/Elasticsearch installed
- You prefer manual configuration

---

## 🎯 Recommended Next Step

**Install Docker Desktop now:**
1. Go to: https://www.docker.com/products/docker-desktop/
2. Download and install
3. Restart computer
4. Come back and run `docker compose up -d`

---

## 📚 Need More Help?

- **Docker Installation:** See `INSTALL_DOCKER.md`
- **Manual Setup:** See `MANUAL_SETUP.md`
- **Troubleshooting:** See `QUICK_FIX.md`


