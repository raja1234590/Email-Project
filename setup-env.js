/**
 * Setup .env file with Supabase configuration
 * Run: node setup-env.js
 */

const fs = require('fs');
const path = require('path');

const envContent = `# Server Configuration
PORT=3000
NODE_ENV=development

# Elasticsearch Configuration
# Update this after setting up Elastic Cloud
ELASTICSEARCH_NODE=http://localhost:9200
ELASTICSEARCH_INDEX=emails
# ELASTICSEARCH_USERNAME=elastic
# ELASTICSEARCH_PASSWORD=your-elastic-password

# OpenAI Configuration (REQUIRED - add your OpenAI API key)
OPENAI_API_KEY=sk-your-openai-api-key-here

# Slack Configuration (Optional - leave empty if not using)
SLACK_BOT_TOKEN=
SLACK_CHANNEL_ID=

# Webhook Configuration (Optional - leave empty if not using)
WEBHOOK_URL=

# Database Configuration (Supabase PostgreSQL)
# Password contains # so it's URL-encoded as %23
DATABASE_URL=postgresql://postgres:Gnana123%23@db.pcanwsapwsfbamingqyk.supabase.co:5432/postgres

# IMAP Accounts (REQUIRED - minimum 2 accounts)
# Format: email:password:host:port
# Example for Gmail (replace with your actual accounts):
IMAP_ACCOUNTS=user1@gmail.com:your-app-password1:imap.gmail.com:993,user2@gmail.com:your-app-password2:imap.gmail.com:993
`;

const envPath = path.join(__dirname, '.env');

try {
  fs.writeFileSync(envPath, envContent, 'utf8');
  console.log('✅ .env file created successfully!');
  console.log('\n📝 Next steps:');
  console.log('1. Edit .env file and add:');
  console.log('   - OPENAI_API_KEY (get from https://platform.openai.com/api-keys)');
  console.log('   - IMAP_ACCOUNTS (your email accounts in format: email:password:host:port)');
  console.log('2. Set up Elastic Cloud (see START_HERE_CLOUD.md)');
  console.log('3. Run: npm run check-services');
  console.log('4. Run: npm start');
} catch (error) {
  console.error('❌ Error creating .env file:', error.message);
  process.exit(1);
}


