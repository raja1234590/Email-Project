/**
 * Setup .env file for Docker setup
 * Run: node setup-docker-env.js
 */

const fs = require('fs');
const path = require('path');

const envContent = `# Server Configuration
PORT=3000
NODE_ENV=development

# Elasticsearch Configuration (Docker)
ELASTICSEARCH_NODE=http://localhost:9200
ELASTICSEARCH_INDEX=emails

# OpenAI Configuration (REQUIRED - add your OpenAI API key)
OPENAI_API_KEY=sk-your-openai-api-key-here

# Slack Configuration (Optional - leave empty if not using)
SLACK_BOT_TOKEN=
SLACK_CHANNEL_ID=

# Webhook Configuration (Optional - leave empty if not using)
WEBHOOK_URL=

# Database Configuration (Docker PostgreSQL with pgvector)
DATABASE_URL=postgresql://emailuser:emailpass@localhost:5432/email_aggregator

# IMAP Accounts (REQUIRED - minimum 2 accounts)
# Format: email:password:host:port
# Example for Gmail (replace with your actual accounts):
IMAP_ACCOUNTS=user1@gmail.com:your-app-password1:imap.gmail.com:993,user2@gmail.com:your-app-password2:imap.gmail.com:993
`;

const envPath = path.join(__dirname, '.env');

try {
  fs.writeFileSync(envPath, envContent, 'utf8');
  console.log('✅ .env file updated for Docker setup!');
  console.log('\n📝 Next steps:');
  console.log('1. Start Docker services:');
  console.log('   docker compose up -d');
  console.log('');
  console.log('2. Wait 30-60 seconds for services to start');
  console.log('');
  console.log('3. Verify services are running:');
  console.log('   docker ps');
  console.log('');
  console.log('4. Test connections:');
  console.log('   npm run check-services');
  console.log('');
  console.log('5. Edit .env file and add:');
  console.log('   - OPENAI_API_KEY');
  console.log('   - IMAP_ACCOUNTS (at least 2 email accounts)');
  console.log('');
  console.log('6. Start the application:');
  console.log('   npm start');
} catch (error) {
  console.error('❌ Error updating .env file:', error.message);
  process.exit(1);
}

