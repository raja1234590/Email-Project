# ReachInbox Email Aggregator

A feature-rich onebox email aggregator with AI-powered categorization, real-time IMAP synchronization, and intelligent reply suggestions.

## Features

### ✅ Implemented Features

1. **Real-Time Email Synchronization**
   - Syncs multiple IMAP accounts in real-time (minimum 2 accounts)
   - Fetches last 30 days of emails on initial sync
   - Uses persistent IMAP connections with IDLE mode (no cron jobs!)

2. **Searchable Storage using Elasticsearch**
   - Stores emails in locally hosted Elasticsearch instance
   - Full-text search across subject, body, and sender
   - Filter by folder, account, category, date range, and more

3. **AI-Based Email Categorization**
   - Automatically categorizes emails into:
     - **Interested** - Shows interest or wants more information
     - **Meeting Booked** - Mentions scheduled meetings/appointments
     - **Not Interested** - Explicitly declines or shows no interest
     - **Spam** - Unsolicited promotional content
     - **Out of Office** - Automated out-of-office replies

4. **Slack & Webhook Integration**
   - Sends Slack notifications for every "Interested" email
   - Triggers webhooks for external automation on "Interested" emails

5. **Frontend Interface**
   - Modern, responsive UI to display emails
   - Filter by folder, account, and category
   - Real-time email search powered by Elasticsearch
   - Email detail view with AI categorization

6. **AI-Powered Suggested Replies** ⭐
   - Stores product/outreach agenda in PostgreSQL with pgvector
   - Uses RAG (Retrieval-Augmented Generation) with OpenAI
   - Suggests context-aware replies based on email content and agenda

## Architecture

```
┌─────────────┐
│   Frontend  │ (React-like UI)
└──────┬──────┘
       │
┌──────▼──────────────────────────────────────┐
│         Express.js API Server              │
│  ┌──────────────────────────────────────┐  │
│  │  IMAP Service (IDLE Mode)           │  │
│  │  - Real-time email sync             │  │
│  └──────────────┬───────────────────────┘  │
│                 │                           │
│  ┌──────────────▼───────────────────────┐  │
│  │  AI Service                          │  │
│  │  - Email categorization              │  │
│  │  - Reply generation (RAG)            │  │
│  └──────────────┬───────────────────────┘  │
│                 │                           │
│  ┌──────────────▼───────────────────────┐  │
│  │  Elasticsearch Service               │  │
│  │  - Email indexing & search           │  │
│  └──────────────────────────────────────┘  │
│  ┌──────────────────────────────────────┐  │
│  │  Vector Service (PostgreSQL+pgvector)│  │
│  │  - Product agenda storage            │  │
│  │  - Semantic search                   │  │
│  └──────────────────────────────────────┘  │
│  ┌──────────────────────────────────────┐  │
│  │  Slack & Webhook Services            │  │
│  └──────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
       │                    │
┌──────▼──────┐    ┌─────────▼─────────┐
│ Elasticsearch│    │  PostgreSQL      │
│  (Docker)    │    │  + pgvector      │
└──────────────┘    └──────────────────┘
```

## Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose
- OpenAI API key
- (Optional) Slack Bot Token and Channel ID
- (Optional) Webhook URL (e.g., from webhook.site)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ReachInbox
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Docker Services

Start Elasticsearch and PostgreSQL with pgvector:

```bash
docker-compose up -d
```

Wait for services to be ready (about 30-60 seconds).

### 4. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and configure:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Elasticsearch (defaults work with docker-compose)
ELASTICSEARCH_NODE=http://localhost:9200
ELASTICSEARCH_INDEX=emails

# OpenAI Configuration (REQUIRED)
OPENAI_API_KEY=sk-your-openai-api-key-here

# Slack Configuration (Optional)
SLACK_BOT_TOKEN=xoxb-your-slack-bot-token
SLACK_CHANNEL_ID=your-channel-id

# Webhook Configuration (Optional)
WEBHOOK_URL=https://webhook.site/your-unique-url

# Database Configuration (defaults work with docker-compose)
DATABASE_URL=postgresql://emailuser:emailpass@localhost:5432/email_aggregator

# IMAP Accounts (REQUIRED - minimum 2 accounts)
# Format: email:password:host:port
# Example for Gmail:
IMAP_ACCOUNTS=user1@gmail.com:app-password1:imap.gmail.com:993,user2@gmail.com:app-password2:imap.gmail.com:993
```

**IMAP Account Setup:**
- For Gmail: Enable 2FA and create an App Password
- For Outlook: Use your email and password with `outlook.office365.com:993`
- Format: `email:password:host:port` (comma-separated for multiple accounts)

### 5. Build and Start the Application

```bash
# Build TypeScript
npm run build

# Start the server
npm start

# Or for development with auto-reload
npm run dev
```

The server will start on `http://localhost:3000`

### 6. Add Product Agenda (for AI Reply Suggestions)

Use the API to add your product/outreach agenda:

```bash
curl -X POST http://localhost:3000/api/agenda \
  -H "Content-Type: application/json" \
  -d '{
    "content": "I am applying for a job position. If the lead is interested, share the meeting booking link: https://cal.com/example"
  }'
```

Or use Postman (see Postman Collection section below).

## API Endpoints

### Email Endpoints

- `GET /api/emails/search` - Search emails with filters
  - Query params: `q`, `account`, `folder`, `category`, `from`, `subject`, `dateFrom`, `dateTo`, `page`, `size`
  
- `GET /api/emails/:id` - Get email by ID

- `GET /api/emails/accounts/list` - List all email accounts

- `GET /api/emails/folders/list` - List folders (optionally filtered by account)

- `PATCH /api/emails/:id/category` - Update email category
  - Body: `{ "category": "Interested" }`

- `POST /api/emails/:id/suggest-reply` - Get AI-suggested reply for an email

### Agenda Endpoints

- `POST /api/agenda` - Add product agenda
  - Body: `{ "content": "...", "metadata": {...} }`

- `GET /api/agenda` - Get all product agenda

- `POST /api/agenda/search` - Search similar agenda
  - Body: `{ "query": "...", "limit": 3 }`

### Health Check

- `GET /health` - Server health status

## Postman Collection

A Postman collection is available for testing all API endpoints. Import `postman_collection.json` into Postman.

### Key Test Scenarios:

1. **Add Product Agenda**
   ```
   POST /api/agenda
   {
     "content": "I am applying for a job position. If the lead is interested, share the meeting booking link: https://cal.com/example"
   }
   ```

2. **Search Emails**
   ```
   GET /api/emails/search?q=interview&category=Interested
   ```

3. **Get Suggested Reply**
   ```
   POST /api/emails/{emailId}/suggest-reply
   ```

## Frontend Usage

1. Open `http://localhost:3000` in your browser
2. Use the search bar to search emails
3. Apply filters by account, folder, or category
4. Click on any email to view details and get AI-suggested replies

## How It Works

### Real-Time Email Sync

1. On startup, the application connects to all configured IMAP accounts
2. Fetches the last 30 days of emails and indexes them in Elasticsearch
3. Sets up IDLE mode for each account to receive real-time updates
4. When new emails arrive, they are automatically:
   - Categorized using AI
   - Indexed in Elasticsearch
   - If "Interested", triggers Slack notification and webhook

### AI Categorization

Uses OpenAI GPT-3.5-turbo to analyze email content and categorize into predefined categories.

### AI Reply Suggestions (RAG)

1. Product/outreach agenda is stored in PostgreSQL with vector embeddings
2. When requesting a reply suggestion:
   - Email content is used to search for similar agenda items
   - Relevant context is retrieved
   - OpenAI GPT-4 generates a context-aware reply

## Testing

### Manual Testing Checklist

- [ ] IMAP accounts connect successfully
- [ ] Historical emails are fetched and indexed
- [ ] New emails trigger in real-time (send a test email)
- [ ] Email categorization works correctly
- [ ] "Interested" emails trigger Slack/webhook
- [ ] Search functionality works
- [ ] Filters work correctly
- [ ] AI reply suggestions work (after adding agenda)

### Test with Postman

1. Import the Postman collection
2. Set up environment variables in Postman
3. Test each endpoint systematically

## Troubleshooting

### IMAP Connection Issues

- Verify credentials and host/port
- For Gmail: Ensure 2FA is enabled and App Password is used
- Check firewall settings

### Elasticsearch Not Available

- Ensure Docker is running: `docker ps`
- Check Elasticsearch logs: `docker logs email-aggregator-elasticsearch`
- Wait for Elasticsearch to fully start (may take 30-60 seconds)

### PostgreSQL Connection Issues

- Ensure Docker container is running: `docker ps`
- Check PostgreSQL logs: `docker logs email-aggregator-postgres`
- Verify DATABASE_URL in .env

### OpenAI API Errors

- Verify API key is correct
- Check API quota/limits
- Ensure sufficient credits

## Project Structure

```
ReachInbox/
├── src/
│   ├── config/          # Configuration management
│   ├── routes/          # API routes
│   ├── services/        # Business logic services
│   │   ├── imap.service.ts
│   │   ├── elasticsearch.service.ts
│   │   ├── ai.service.ts
│   │   ├── slack.service.ts
│   │   ├── webhook.service.ts
│   │   └── vector.service.ts
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions
│   └── index.ts         # Application entry point
├── public/              # Frontend files
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── docker-compose.yml   # Docker services configuration
├── package.json
├── tsconfig.json
└── README.md
```

## Technology Stack

- **Backend**: Node.js, TypeScript, Express.js
- **Email**: IMAP (node-imap) with IDLE mode
- **Search**: Elasticsearch
- **AI**: OpenAI GPT-3.5-turbo, GPT-4, text-embedding-ada-002
- **Vector DB**: PostgreSQL with pgvector extension
- **Notifications**: Slack Web API
- **Frontend**: Vanilla JavaScript, HTML, CSS

## Future Enhancements

- [ ] Support for more email providers
- [ ] Email threading
- [ ] Advanced analytics dashboard
- [ ] Multi-user support
- [ ] Email templates
- [ ] Scheduled email sending
- [ ] Integration with CRM systems

## License

MIT

## Author

Built for ReachInbox Backend Engineer Assignment


