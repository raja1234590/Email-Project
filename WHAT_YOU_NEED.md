# ✅ What You Still Need to Add

## Current Status
✅ Supabase PostgreSQL - **DONE** (configured in .env)
❌ Elasticsearch - **Need to set up**
❌ OpenAI API Key - **Need to add**
❌ IMAP Email Accounts - **Need to add**

---

## 1. Elasticsearch Setup (5 minutes)

### Option A: Elastic Cloud (FREE 14-day trial)

1. **Go to:** https://cloud.elastic.co/registration
2. **Sign up** (free, no credit card needed)
3. **Create deployment:**
   - Click "Create deployment"
   - Name: `email-aggregator`
   - Choose free tier → Create
   - Wait 5-10 minutes

4. **Get connection info:**
   - Click your deployment
   - Copy the **Elasticsearch endpoint** URL
   - Username: `elastic`
   - Password: (shown on screen - save it!)

5. **Update .env file:**
   ```env
   ELASTICSEARCH_NODE=https://xxxxx.es.cloud.es.io:9243
   ELASTICSEARCH_USERNAME=elastic
   ELASTICSEARCH_PASSWORD=your-elastic-password
   ```

### Option B: Skip for Now (Use Mock)

You can test other features without Elasticsearch, but search won't work until you set it up.

---

## 2. OpenAI API Key (2 minutes)

1. **Go to:** https://platform.openai.com/api-keys
2. **Sign up / Log in**
3. **Create API Key:**
   - Click "Create new secret key"
   - Name it: `email-aggregator`
   - Copy the key (starts with `sk-`)

4. **Update .env file:**
   ```env
   OPENAI_API_KEY=sk-your-actual-key-here
   ```

**Note:** OpenAI charges per use, but for testing the assignment, it should cost less than $1-2.

---

## 3. IMAP Email Accounts (5 minutes)

You need **at least 2 email accounts** for testing.

### For Gmail:

1. **Enable 2-Factor Authentication:**
   - Go to Google Account → Security
   - Enable 2-Step Verification

2. **Create App Password:**
   - Go to: https://myaccount.google.com/apppasswords
   - Generate app password for "Mail"
   - Copy the 16-character password

3. **Format for .env:**
   ```env
   IMAP_ACCOUNTS=your-email@gmail.com:your-app-password:imap.gmail.com:993,another-email@gmail.com:another-app-password:imap.gmail.com:993
   ```

### For Outlook:

```env
IMAP_ACCOUNTS=email@outlook.com:password:outlook.office365.com:993
```

### Update .env file:
```env
IMAP_ACCOUNTS=email1:password1:host1:port1,email2:password2:host2:port2
```

**Format:** `email:password:host:port` (comma-separated for multiple accounts)

---

## 4. Test Everything

After adding all the above, test:

```bash
# Check if services are accessible
npm run check-services

# Should show:
# ✅ PostgreSQL is accessible
# ✅ Elasticsearch is accessible (if set up)

# Then start the app
npm start
```

---

## Quick Checklist

- [x] Supabase PostgreSQL - **DONE**
- [ ] Elasticsearch (Elastic Cloud) - Add URL, username, password to .env
- [ ] OpenAI API Key - Add to .env
- [ ] IMAP Accounts - Add at least 2 accounts to .env
- [ ] Test with `npm run check-services`
- [ ] Run `npm start`

---

## Need Help?

- **Elastic Cloud:** See `START_HERE_CLOUD.md`
- **OpenAI:** https://platform.openai.com/docs
- **Gmail App Password:** https://support.google.com/accounts/answer/185833


