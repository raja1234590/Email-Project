# Supabase Connection Checklist

## Current Issue: ENOTFOUND Error

The hostname `db.pcanwsapwsfbamingqyk.supabase.co` cannot be resolved.

## Most Common Causes:

### ✅ 1. Supabase Project is Paused (Most Likely!)

**How to Fix:**
1. Go to: **https://supabase.com/dashboard**
2. Look for your project
3. If it shows **"Paused"** → Click **"Resume"**
4. **Wait 1-2 minutes** for the project to activate
5. Try connecting again: `node test-db.js`

---

### ✅ 2. Wrong Connection String

**How to Verify:**
1. Go to: **https://supabase.com/dashboard**
2. Click on your project
3. Go to: **Settings** → **Database**
4. Scroll to **"Connection string"** section
5. Click the **"URI"** tab
6. Copy the connection string shown
7. It should look like:
   ```
   postgresql://postgres.[ref]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres
   ```
   OR
   ```
   postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres
   ```

**Update `.env` file:**
- Replace the `DATABASE_URL` line with the correct connection string
- If password contains `#`, replace it with `%23`

---

### ✅ 3. Connection Pooler vs Direct Connection

Supabase offers two connection strings:

1. **Connection Pooler** (Recommended for serverless):
   - Port: **6543**
   - URL: `pooler.supabase.com`

2. **Direct Connection**:
   - Port: **5432**
   - URL: `db.xxxxx.supabase.co`

**Try using the Connection Pooler:**
1. In Supabase Dashboard → Settings → Database
2. Look for **"Connection pooler"** section
3. Copy the **URI** connection string from there
4. Update `.env` file

---

## Quick Fix Steps:

### Step 1: Check Project Status
```
Go to: https://supabase.com/dashboard
→ Is project showing "Active" or "Paused"?
→ If Paused → Click "Resume" → Wait 2 minutes
```

### Step 2: Get Correct Connection String
```
In Dashboard:
→ Settings → Database
→ Copy "URI" connection string
→ Update .env file
```

### Step 3: Test Connection
```bash
node test-db.js
```

Should show: ✅ Successfully connected!

---

## Alternative: Create New Supabase Project

If the current project has issues:

1. Go to: **https://supabase.com/dashboard**
2. Click **"New Project"**
3. Name: `email-aggregator-v2`
4. Set password (remember it!)
5. Wait for project to be ready
6. Copy connection string
7. Update `.env` file

---

## Still Not Working?

**Run diagnostic:**
```bash
node verify-supabase.js
```

This will check:
- ✅ If .env file exists
- ✅ If hostname can be resolved (DNS)
- ✅ Connection string format

**Most likely solution:** Resume your Supabase project in the dashboard!


