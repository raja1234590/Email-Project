/**
 * Setup .env file for cloud services (no Docker)
 * Run: node setup-cloud-final.js
 */

const fs = require('fs');
const path = require('path');

const envContent = `# Server Configuration
PORT=3000
NODE_ENV=development

# Elasticsearch Configuration (Elastic Cloud)
# Get these from: https://cloud.elastic.co
# After creating deployment, copy the Elasticsearch endpoint URL
ELASTICSEARCH_NODE=https://your-elasticsearch-url.es.cloud.es.io:9243
ELASTICSEARCH_USERNAME=elastic
ELASTICSEARCH_PASSWORD=your-elastic-password-here
ELASTICSEARCH_INDEX=emails

# OpenAI Configuration (REQUIRED)
# Get from: https://platform.openai.com/api-keys
OPENAI_API_KEY=sk-your-openai-api-key-here

# Slack Configuration (Optional - leave empty if not using)
SLACK_BOT_TOKEN=
SLACK_CHANNEL_ID=

# Webhook Configuration (Optional - leave empty if not using)
WEBHOOK_URL=

# Database Configuration (Supabase PostgreSQL)
# You already have this! Just make sure Supabase project is ACTIVE (not paused)
DATABASE_URL=postgresql://postgres:Gnana123%23@db.pcanwsapwsfbamingqyk.supabase.co:5432/postgres

# IMAP Accounts (REQUIRED - minimum 2 accounts)
# Format: email:password:host:port
# Example for Gmail (replace with your actual accounts):
IMAP_ACCOUNTS=user1@gmail.com:your-app-password1:imap.gmail.com:993,user2@gmail.com:your-app-password2:imap.gmail.com:993

# NOTE: For Gmail, you need to:
# 1. Enable 2-Factor Authentication
# 2. Create App Password: https://myaccount.google.com/apppasswords
# 3. Use the 16-character app password (not your regular password)
`;

const envPath = path.join(__dirname, '.env');

try {
  fs.writeFileSync(envPath, envContent, 'utf8');
  console.log('✅ .env file updated for CLOUD setup!');
  console.log('');
  console.log('📝 Next steps:');
  console.log('');
  console.log('1. Set up Elastic Cloud (5 minutes):');
  console.log('   → Go to: https://cloud.elastic.co/registration');
  console.log('   → Sign up (free 14-day trial)');
  console.log('   → Create deployment');
  console.log('   → Copy Elasticsearch endpoint URL, username, password');
  console.log('   → Update .env file with these values');
  console.log('');
  console.log('2. Add OpenAI API Key:');
  console.log('   → Get from: https://platform.openai.com/api-keys');
  console.log('   → Add to .env file');
  console.log('');
  console.log('3. Add IMAP Email Accounts:');
  console.log('   → At least 2 email accounts');
  console.log('   → For Gmail: Enable 2FA → Create App Password');
  console.log('   → Add to .env file');
  console.log('');
  console.log('4. Make sure Supabase project is ACTIVE:');
  console.log('   → Go to: https://supabase.com/dashboard');
  console.log('   → If paused, click "Resume"');
  console.log('');
  console.log('5. Test and run:');
  console.log('   → npm run check-services');
  console.log('   → npm run build');
  console.log('   → npm start');
  console.log('');
  console.log('✅ No Docker needed - everything in the cloud!');
} catch (error) {
  console.error('❌ Error updating .env file:', error.message);
  process.exit(1);
}

