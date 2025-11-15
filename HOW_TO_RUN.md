# How to Run the Project

## Prerequisites

Before running the project, ensure you have:
- ✅ Node.js 18+ installed
- ✅ npm installed
- ✅ Docker Desktop installed and running
- ✅ OpenAI API key
- ✅ At least 2 IMAP email accounts configured

## Step-by-Step Instructions

### Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages including Express, IMAP, Elasticsearch client, OpenAI, etc.

### Step 2: Start Docker Services

Start Elasticsearch and PostgreSQL containers:

```bash
docker-compose up -d
```

Wait for services to be ready (about 30-60 seconds). You can check status with:

```bash
docker ps
```

You should see two containers running:
- `email-aggregator-elasticsearch`
- `email-aggregator-postgres`

### Step 3: Configure Environment Variables

Create a `.env` file in the root directory:

```bash
# On Windows (PowerShell)
Copy-Item .env.example .env

# On Linux/Mac
cp .env.example .env
```

Then edit `.env` and configure:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Elasticsearch (defaults work with docker-compose)
ELASTICSEARCH_NODE=http://localhost:9200
ELASTICSEARCH_INDEX=emails

# OpenAI Configuration (REQUIRED)
OPENAI_API_KEY=sk-your-actual-openai-api-key-here

# Slack Configuration (Optional - leave empty if not using)
SLACK_BOT_TOKEN=
SLACK_CHANNEL_ID=

# Webhook Configuration (Optional - leave empty if not using)
WEBHOOK_URL=

# Database Configuration (defaults work with docker-compose)
DATABASE_URL=postgresql://emailuser:emailpass@localhost:5432/email_aggregator

# IMAP Accounts (REQUIRED - minimum 2 accounts)
# Format: email:password:host:port
# Example for Gmail:
IMAP_ACCOUNTS=user1@gmail.com:your-app-password:imap.gmail.com:993,user2@gmail.com:your-app-password:imap.gmail.com:993
```

**Important IMAP Setup:**
- For Gmail: Enable 2FA and create an App Password (not your regular password)
- For Outlook: Use `outlook.office365.com:993`
- Format: `email:password:host:port` (comma-separated for multiple)

### Step 4: Build the Project

Compile TypeScript to JavaScript:

```bash
npm run build
```

This creates the `dist/` folder with compiled JavaScript.

### Step 5: Start the Server

**Option A: Production Mode**
```bash
npm start
```

**Option B: Development Mode (with auto-reload)**
```bash
npm run dev
```

You should see output like:
```
Server running on port 3000
Connected to IMAP: user1@gmail.com
IDLE mode set up for user1@gmail.com
...
```

### Step 6: Add Product Agenda (for AI Reply Suggestions)

Open a new terminal and run:

```bash
curl -X POST http://localhost:3000/api/agenda \
  -H "Content-Type: application/json" \
  -d "{\"content\": \"I am applying for a job position. If the lead is interested, share the meeting booking link: https://cal.com/example\"}"
```

Or use Postman (import `postman_collection.json`).

### Step 7: Access the Frontend

Open your browser and navigate to:

```
http://localhost:3000
```

You should see the email aggregator interface.

## Testing the Application

### Test Email Sync

1. Send a test email to one of your configured IMAP accounts
2. The email should appear in the frontend within seconds (real-time sync)
3. Check the server logs to see email processing

### Test Search

1. Use the search bar in the frontend
2. Try filtering by account, folder, or category
3. Test the API directly:
   ```bash
   curl "http://localhost:3000/api/emails/search?q=test"
   ```

### Test AI Categorization

1. Send emails with different content
2. Check if they're categorized correctly
3. View categories in the frontend or via API

### Test AI Reply Suggestions

1. Click on any email in the frontend
2. Scroll down to see the "AI Suggested Reply" section
3. The reply should be context-aware based on your product agenda

## Troubleshooting

### Docker Services Not Starting

```bash
# Check Docker is running
docker ps

# Check logs
docker logs email-aggregator-elasticsearch
docker logs email-aggregator-postgres

# Restart services
docker-compose restart
```

### IMAP Connection Errors

- Verify credentials in `.env`
- For Gmail: Ensure you're using an App Password (not regular password)
- Check firewall settings
- Verify host and port are correct

### Elasticsearch Connection Errors

- Wait 30-60 seconds after starting Docker
- Check Elasticsearch is running: `curl http://localhost:9200`
- Check logs: `docker logs email-aggregator-elasticsearch`

### TypeScript Build Errors

```bash
# Clean and rebuild
rm -rf dist
npm run build
```

### Port Already in Use

If port 3000 is already in use, change it in `.env`:
```env
PORT=3001
```

## Stopping the Application

1. Press `Ctrl+C` in the terminal running the server
2. Stop Docker services:
   ```bash
   docker-compose down
   ```

## Quick Start Script

For convenience, you can create a startup script:

**Windows (`start.bat`):**
```batch
@echo off
echo Starting Docker services...
docker-compose up -d
timeout /t 10
echo Installing dependencies...
call npm install
echo Building project...
call npm run build
echo Starting server...
call npm start
```

**Linux/Mac (`start.sh`):**
```bash
#!/bin/bash
echo "Starting Docker services..."
docker-compose up -d
sleep 10
echo "Installing dependencies..."
npm install
echo "Building project..."
npm run build
echo "Starting server..."
npm start
```

Make it executable:
```bash
chmod +x start.sh
```

## Verification Checklist

- [ ] Docker containers are running
- [ ] `.env` file is configured correctly
- [ ] Dependencies installed (`node_modules` exists)
- [ ] Project built successfully (`dist` folder exists)
- [ ] Server starts without errors
- [ ] Frontend accessible at http://localhost:3000
- [ ] IMAP accounts connected (check server logs)
- [ ] Product agenda added (for reply suggestions)

## Next Steps

1. Send test emails to your configured accounts
2. Verify real-time synchronization
3. Test search and filtering
4. Try AI reply suggestions
5. Test Slack/webhook integrations (if configured)

For more details, see `README.md` and `SETUP.md`.


