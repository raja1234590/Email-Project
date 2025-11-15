# 🚀 Quick Cloud Setup (No Installation!)

## Fastest Option: Supabase + Elastic Cloud

### 5-Minute Setup:

#### 1. Supabase (PostgreSQL) - 2 minutes

1. Go to: **https://supabase.com**
2. Click "Start your project" → Sign up
3. Click "New Project"
4. Name: `email-aggregator`
5. Set password → Create
6. Wait 2 minutes
7. Go to: **Settings → Database**
8. Copy the **Connection string**

#### 2. Elastic Cloud (Elasticsearch) - 3 minutes

1. Go to: **https://cloud.elastic.co/registration**
2. Sign up (free 14-day trial, no credit card)
3. Click "Create deployment"
4. Name: `email-aggregator`
5. Choose free tier → Create
6. Wait 5-10 minutes
7. Copy the **Elasticsearch endpoint URL**
8. Note the **username** (usually `elastic`) and **password**

#### 3. Update .env

```env
# Use Supabase connection string
DATABASE_URL=postgresql://postgres:[PASSWORD]@db.xxxxx.supabase.co:5432/postgres

# Use Elastic Cloud endpoint
ELASTICSEARCH_NODE=https://xxxxx.es.cloud.es.io:9243

# Add if Elasticsearch requires auth (update elasticsearch service to handle this)
OPENAI_API_KEY=sk-your-key
IMAP_ACCOUNTS=email1:pass1:imap.gmail.com:993,email2:pass2:imap.gmail.com:993
```

#### 4. Run

```bash
npm run build
npm start
```

**Done!** No local installation needed! 🎉

---

## Alternative: All-in-One Railway

1. Go to: **https://railway.app**
2. Sign up with GitHub
3. New Project → Add PostgreSQL
4. Railway gives you connection string automatically
5. For Elasticsearch, use Elastic Cloud (above)

---

## Cost: FREE! 💰

- Supabase: Free tier (500MB database)
- Elastic Cloud: 14-day free trial (then $95/month, but you can cancel)
- Or use Bonsai free tier for Elasticsearch

For assignment purposes, the free tiers are enough!


