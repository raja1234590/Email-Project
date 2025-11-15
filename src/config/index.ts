import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  
  elasticsearch: {
    node: process.env.ELASTICSEARCH_NODE || 'http://localhost:9200',
    index: process.env.ELASTICSEARCH_INDEX || 'emails',
  },
  
  openai: {
    apiKey: process.env.OPENAI_API_KEY || '',
  },
  
  slack: {
    botToken: process.env.SLACK_BOT_TOKEN || '',
    channelId: process.env.SLACK_CHANNEL_ID || '',
  },
  
  webhook: {
    url: process.env.WEBHOOK_URL || '',
  },
  
  database: {
    url: process.env.DATABASE_URL || 'postgresql://emailuser:emailpass@localhost:5432/email_aggregator',
  },
  
  imap: {
    accounts: parseIMAPAccounts(process.env.IMAP_ACCOUNTS || ''),
  },
};

function parseIMAPAccounts(accountsString: string): Array<{
  email: string;
  password: string;
  host: string;
  port: number;
  tls: boolean;
}> {
  if (!accountsString) return [];
  
  return accountsString.split(',').map(account => {
    const parts = account.trim().split(':');
    if (parts.length < 4) {
      throw new Error(`Invalid IMAP account format: ${account}. Expected: email:password:host:port`);
    }
    
    return {
      email: parts[0],
      password: parts[1],
      host: parts[2],
      port: parseInt(parts[3], 10) || 993,
      tls: true,
    };
  });
}

