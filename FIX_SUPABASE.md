# Fix Supabase Connection

## Issue: Connection Failed (ENOTFOUND)

The Supabase host couldn't be resolved. Here's how to fix it:

## Step 1: Verify Supabase Project

1. **Go to:** https://supabase.com/dashboard
2. **Check your project:**
   - Is it **active** (not paused)?
   - If paused, click **"Resume"**
   - Wait 1-2 minutes for it to be ready

## Step 2: Get Correct Connection String

1. **In Supabase Dashboard:**
   - Click on your project: `email-aggregator`
   - Go to: **Settings** → **Database**
   - Scroll to **Connection string**

2. **Copy the URI connection string:**
   - Look for **"URI"** tab (not "JDBC" or others)
   - It should look like:
     ```
     postgresql://postgres:[YOUR-PASSWORD]@db.xxxxx.supabase.co:5432/postgres
     ```

3. **Update your `.env` file:**
   - Open `.env` in the project root
   - Find the line: `DATABASE_URL=...`
   - Replace with the connection string from Supabase
   - **Important:** If password contains `#`, replace it with `%23` in the URL

## Step 3: Test Connection

After updating `.env`:

```bash
node test-db.js
```

Should show: ✅ Successfully connected to PostgreSQL!

## Common Issues

### Issue 1: Project is Paused
**Fix:** Resume the project in Supabase dashboard

### Issue 2: Wrong Connection String Format
**Fix:** Make sure you're copying the **URI** format, not JDBC or others

### Issue 3: Password Encoding
**Fix:** If password has special characters:
- `#` → `%23`
- `@` → `%40`
- ` ` (space) → `%20`

### Issue 4: Network/Firewall
**Fix:** Check if your network allows connections to Supabase

## Still Not Working?

Try this in Supabase SQL Editor:
```sql
SELECT version();
```

If this works, the database is fine - it's a connection string issue.

**Then:**
1. Double-check the connection string from Settings → Database
2. Make sure password encoding is correct
3. Verify project is active (not paused)


