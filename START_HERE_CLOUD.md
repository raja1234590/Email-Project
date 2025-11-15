# 🎯 START HERE - Cloud Setup (No Installation!)

## Perfect for Limited Storage! 💾

You don't need to install **anything** on your laptop. We'll use **free cloud services**!

---

## ⚡ Quick Setup (10 minutes)

### Step 1: Supabase (PostgreSQL) - FREE

1. **Go to:** https://supabase.com
2. **Sign up** (free, no credit card needed)
3. **Create New Project:**
   - Name: `email-aggregator`
   - Set a password (save it!)
   - Click "Create new project"
   - Wait 2-3 minutes

4. **Get Connection String:**
   - Go to: **Settings → Database**
   - Copy the **Connection string** (URI)
   - Looks like: `postgresql://postgres:[PASSWORD]@db.xxxxx.supabase.co:5432/postgres`

5. **Enable pgvector:**
   - Go to: **SQL Editor**
   - Run:
     ```sql
     CREATE EXTENSION IF NOT EXISTS vector;
     ```

### Step 2: Elastic Cloud (Elasticsearch) - FREE 14-day trial

1. **Go to:** https://cloud.elastic.co/registration
2. **Sign up** (free 14-day trial, no credit card)
3. **Create Deployment:**
   - Click "Create deployment"
   - Name: `email-aggregator`
   - Choose **Cloud** (free tier)
   - Click "Create deployment"
   - Wait 5-10 minutes

4. **Get Connection Info:**
   - Once ready, click your deployment
   - Copy the **Elasticsearch endpoint** URL
   - Note: **Username** (usually `elastic`) and **Password**

### Step 3: Update .env File

Create/update `.env` file:

```env
PORT=3000
NODE_ENV=development

# Elasticsearch Cloud
ELASTICSEARCH_NODE=https://xxxxx.es.us-central1.gcp.cloud.es.io:9243
ELASTICSEARCH_USERNAME=elastic
ELASTICSEARCH_PASSWORD=your-elastic-password
ELASTICSEARCH_INDEX=emails

# PostgreSQL Cloud (Supabase)
DATABASE_URL=postgresql://postgres:your-supabase-password@db.xxxxx.supabase.co:5432/postgres

# OpenAI (REQUIRED)
OPENAI_API_KEY=sk-your-openai-api-key-here

# Slack (Optional)
SLACK_BOT_TOKEN=
SLACK_CHANNEL_ID=

# Webhook (Optional)
WEBHOOK_URL=

# IMAP Accounts (REQUIRED - minimum 2)
IMAP_ACCOUNTS=email1:password1:imap.gmail.com:993,email2:password2:imap.gmail.com:993
```

**Replace:**
- `your-elastic-password` with Elastic Cloud password
- `your-supabase-password` with Supabase password
- `sk-your-openai-api-key-here` with your OpenAI key
- `IMAP_ACCOUNTS` with your email accounts

### Step 4: Test and Run

```bash
# Check if cloud services are accessible
npm run check-services

# Build project
npm run build

# Start server
npm start
```

---

## ✅ That's It!

**No local installation needed!** Everything runs in the cloud.

---

## 💰 Cost: FREE!

- **Supabase:** Free tier (500MB database) - enough for assignment
- **Elastic Cloud:** 14-day free trial - enough to complete assignment
- **Total cost:** $0

---

## 📚 Need Help?

- **Supabase Docs:** https://supabase.com/docs
- **Elastic Cloud Docs:** https://www.elastic.co/guide/en/cloud/current/ec-getting-started.html
- **Detailed Guide:** See `CLOUD_SETUP.md`

---

## 🚀 Ready to Start?

1. Sign up for Supabase (2 minutes)
2. Sign up for Elastic Cloud (3 minutes)
3. Update `.env` file
4. Run `npm start`

**Total time: ~10 minutes, zero local installation!** 🎉


