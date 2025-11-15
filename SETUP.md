# Quick Setup Guide

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Elasticsearch Configuration
ELASTICSEARCH_NODE=http://localhost:9200
ELASTICSEARCH_INDEX=emails

# OpenAI Configuration (REQUIRED)
OPENAI_API_KEY=sk-your-openai-api-key-here

# Slack Configuration (Optional)
SLACK_BOT_TOKEN=xoxb-your-slack-bot-token
SLACK_CHANNEL_ID=your-channel-id

# Webhook Configuration (Optional)
WEBHOOK_URL=https://webhook.site/your-unique-url

# Database Configuration
DATABASE_URL=postgresql://emailuser:emailpass@localhost:5432/email_aggregator

# IMAP Accounts (REQUIRED - minimum 2 accounts)
# Format: email:password:host:port
# Example for Gmail:
IMAP_ACCOUNTS=user1@gmail.com:app-password1:imap.gmail.com:993,user2@gmail.com:app-password2:imap.gmail.com:993
```

## Gmail Setup for IMAP

1. Enable 2-Factor Authentication on your Google account
2. Go to Google Account Settings > Security > App Passwords
3. Generate an App Password for "Mail"
4. Use this App Password (not your regular password) in the IMAP_ACCOUNTS configuration

## Quick Start

1. **Start Docker services:**
   ```bash
   docker-compose up -d
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure .env file** (see above)

4. **Build the project:**
   ```bash
   npm run build
   ```

5. **Start the server:**
   ```bash
   npm start
   ```

6. **Add product agenda (for AI replies):**
   ```bash
   curl -X POST http://localhost:3000/api/agenda \
     -H "Content-Type: application/json" \
     -d '{
       "content": "I am applying for a job position. If the lead is interested, share the meeting booking link: https://cal.com/example"
     }'
   ```

7. **Open the frontend:**
   Navigate to `http://localhost:3000` in your browser

## Testing with Postman

1. Import `postman_collection.json` into Postman
2. Test endpoints starting with Health Check
3. Add product agenda before testing reply suggestions


