# Cloud Setup - No Local Installation Required

Since you have limited storage, we'll use **free cloud services** instead of installing locally!

## 🎯 What We'll Use

1. **Elasticsearch** → Use **Elastic Cloud** (free 14-day trial) or **Bonsai** (free tier)
2. **PostgreSQL** → Use **Supabase** (free tier) or **Neon** (free tier) or **Railway** (free tier)

All of these are **FREE** and require **NO local installation**!

---

## Option 1: Supabase + Elastic Cloud (Recommended)

### Step 1: Set Up Supabase (PostgreSQL with pgvector) - FREE

1. **Sign up:** https://supabase.com
   - Click "Start your project"
   - Sign up with GitHub/Google

2. **Create a new project:**
   - Click "New Project"
   - Name: `email-aggregator`
   - Set a database password (save it!)
   - Choose a region close to you
   - Click "Create new project"
   - Wait 2-3 minutes for setup

3. **Get Connection String:**
   - Go to: Settings → Database
   - Copy the "Connection string" (URI format)
   - It looks like: `postgresql://postgres:[YOUR-PASSWORD]@db.xxxxx.supabase.co:5432/postgres`

4. **Enable pgvector:**
   - Go to: SQL Editor
   - Run this SQL:
     ```sql
     CREATE EXTENSION IF NOT EXISTS vector;
     CREATE DATABASE email_aggregator;
     ```
   - Or just use the default `postgres` database

### Step 2: Set Up Elastic Cloud (Elasticsearch) - FREE 14-day trial

1. **Sign up:** https://cloud.elastic.co/registration
   - Create account (free 14-day trial)
   - No credit card required for trial

2. **Create Deployment:**
   - Click "Create deployment"
   - Name: `email-aggregator`
   - Choose "Cloud" (free tier)
   - Click "Create deployment"
   - Wait 5-10 minutes

3. **Get Connection URL:**
   - Once ready, click on your deployment
   - Copy the "Elasticsearch endpoint"
   - It looks like: `https://xxxxx.es.us-central1.gcp.cloud.es.io:9243`
   - Note: You might need to enable "Allow HTTP" or use HTTPS

4. **Get Credentials:**
   - Username: `elastic`
   - Password: Shown in deployment (save it!)

---

## Option 2: Neon (PostgreSQL) + Bonsai (Elasticsearch)

### Neon Setup (PostgreSQL):

1. **Sign up:** https://neon.tech
   - Free tier available
   - Click "Sign Up"

2. **Create Project:**
   - Click "New Project"
   - Name: `email-aggregator`
   - Click "Create"
   - Copy the connection string

3. **Enable pgvector:**
   - Go to SQL Editor
   - Run: `CREATE EXTENSION vector;`

### Bonsai Setup (Elasticsearch):

1. **Sign up:** https://bonsai.io
   - Free tier available
   - Sign up and create cluster

2. **Get Connection URL:**
   - Copy the cluster URL from dashboard

---

## Option 3: Railway (Both Services) - Easiest!

Railway can host both PostgreSQL and you can add Elasticsearch:

1. **Sign up:** https://railway.app
   - Sign up with GitHub

2. **Create PostgreSQL:**
   - New Project → Add Database → PostgreSQL
   - Railway auto-creates connection string
   - Enable pgvector in SQL editor

3. **For Elasticsearch:**
   - Use Elastic Cloud (see Option 1, Step 2)
   - Or use Bonsai free tier

---

## Update .env File

After setting up cloud services, update your `.env`:

```env
PORT=3000
NODE_ENV=development

# Elasticsearch (Cloud)
ELASTICSEARCH_NODE=https://your-elasticsearch-url.es.cloud.es.io:9243
# Or for Bonsai: https://your-cluster.bonsaisearch.net
ELASTICSEARCH_INDEX=emails

# If Elasticsearch requires authentication:
# ELASTICSEARCH_USERNAME=elastic
# ELASTICSEARCH_PASSWORD=your-password

# PostgreSQL (Cloud - Supabase/Neon/Railway)
DATABASE_URL=postgresql://postgres:password@db.xxxxx.supabase.co:5432/postgres

# OpenAI (REQUIRED)
OPENAI_API_KEY=sk-your-openai-key-here

# IMAP Accounts
IMAP_ACCOUNTS=email1:pass1:imap.gmail.com:993,email2:pass2:imap.gmail.com:993
```

---

## Quick Setup Checklist

- [ ] Sign up for Supabase (or Neon/Railway)
- [ ] Create PostgreSQL database
- [ ] Enable pgvector extension
- [ ] Copy database connection string
- [ ] Sign up for Elastic Cloud (or Bonsai)
- [ ] Create Elasticsearch deployment
- [ ] Copy Elasticsearch URL and credentials
- [ ] Update `.env` file with cloud URLs
- [ ] Run `npm run check-services` to verify
- [ ] Run `npm start`

---

## Recommended: Supabase + Elastic Cloud

**Why:**
- ✅ Both have free tiers
- ✅ Easy setup
- ✅ Good documentation
- ✅ No local installation needed
- ✅ Works from anywhere

**Time:** ~15 minutes to set up both

---

## Need Help?

1. **Supabase:** https://supabase.com/docs
2. **Elastic Cloud:** https://www.elastic.co/guide/en/cloud/current/ec-getting-started.html
3. **Neon:** https://neon.tech/docs

Let me know which service you want to use, and I'll guide you through it!


