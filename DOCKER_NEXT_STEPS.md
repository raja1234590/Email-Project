# ✅ Docker is Installed! Next Steps

## Current Status
✅ Docker is installed (version 28.5.2)
❌ Terminal needs to refresh PATH

## 🔄 Solution: Restart Your Terminal

Since Docker was just installed, you need to:

1. **Close your current Git Bash terminal**
2. **Open a NEW Git Bash terminal**
3. **Navigate back to the project:**
   ```bash
   cd /d/ReachInbox
   ```

4. **Verify Docker works:**
   ```bash
   docker --version
   docker compose version
   ```

## Then Continue with Setup:

### Step 1: Start Docker Services
```bash
docker compose up -d
```

Wait 30-60 seconds for services to start.

### Step 2: Verify Services Are Running
```bash
docker ps
```

You should see two containers:
- `email-aggregator-elasticsearch`
- `email-aggregator-postgres`

### Step 3: Install Dependencies
```bash
npm install
```

### Step 4: Build the Project
```bash
npm run build
```

### Step 5: Create .env File
Create a `.env` file with your configuration:

```env
PORT=3000
NODE_ENV=development

ELASTICSEARCH_NODE=http://localhost:9200
ELASTICSEARCH_INDEX=emails

OPENAI_API_KEY=sk-your-openai-api-key-here

SLACK_BOT_TOKEN=
SLACK_CHANNEL_ID=

WEBHOOK_URL=

DATABASE_URL=postgresql://emailuser:emailpass@localhost:5432/email_aggregator

IMAP_ACCOUNTS=email1:password1:imap.gmail.com:993,email2:password2:imap.gmail.com:993
```

### Step 6: Start the Server
```bash
npm start
```

### Step 7: Access the Frontend
Open your browser and go to: http://localhost:3000

## Quick Checklist

- [ ] Close and reopen terminal
- [ ] `docker compose up -d`
- [ ] `npm install`
- [ ] Create `.env` file
- [ ] `npm run build`
- [ ] `npm start`
- [ ] Open http://localhost:3000

---

## Troubleshooting

If `docker compose` still doesn't work after restarting terminal:

1. **Make sure Docker Desktop is running**
   - Look for the whale icon in system tray
   - Launch Docker Desktop from Start menu if needed

2. **Try full path:**
   ```bash
   /c/Program\ Files/Docker/Docker/resources/bin/docker compose up -d
   ```

3. **Check Docker Desktop is fully started:**
   - Wait 1-2 minutes after launching Docker Desktop
   - Check system tray icon is green


