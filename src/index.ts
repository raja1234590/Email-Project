import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { config } from './config';
import { logger } from './utils/logger';
import { IMAPService } from './services/imap.service';
import { ElasticsearchService } from './services/elasticsearch.service';
import { AIService } from './services/ai.service';
import { SlackService } from './services/slack.service';
import { WebhookService } from './services/webhook.service';
import { VectorService } from './services/vector.service';
import { Email, EmailCategory } from './types';
import { emailRoutes } from './routes/email.routes';
import { agendaRoutes } from './routes/agenda.routes';
import path from 'path';

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(path.join(__dirname, '../public')));

// Services
const elasticsearchService = new ElasticsearchService();
const aiService = new AIService();
const slackService = new SlackService();
const webhookService = new WebhookService();
const vectorService = new VectorService();
let imapService: IMAPService | null = null;

// Initialize services
async function initializeServices() {
  try {
    logger.info('Initializing services...');

    // Initialize Elasticsearch
    await elasticsearchService.initialize();
    logger.info('Elasticsearch initialized');

    // Initialize Vector Database (optional - only needed for AI reply suggestions)
    try {
      await vectorService.initialize();
      logger.info('Vector database initialized');
    } catch (error) {
      logger.warn('Vector database initialization failed - AI reply suggestions will not be available:', error);
      logger.warn('To enable AI reply suggestions, set up PostgreSQL with pgvector extension');
    }

    // Initialize IMAP connections
    if (config.imap.accounts.length > 0) {
      imapService = new IMAPService(config.imap.accounts);
      
      // Set up email processing pipeline
      imapService.on('email', async (email: Email) => {
        try {
          logger.info(`Processing email: ${email.id}`);

          // Categorize email using AI
          const category = await aiService.categorizeEmail(email);
          email.category = category;
          logger.info(`Email ${email.id} categorized as: ${category}`);

          // Index email in Elasticsearch
          await elasticsearchService.indexEmail(email);
          logger.info(`Email ${email.id} indexed in Elasticsearch`);

          // If email is "Interested", send notifications
          if (category === 'Interested') {
            try {
              await slackService.sendNotification(email);
              logger.info(`Slack notification sent for email: ${email.id}`);
            } catch (error) {
              logger.error(`Failed to send Slack notification:`, error);
            }

            try {
              await webhookService.triggerWebhook(email);
              logger.info(`Webhook triggered for email: ${email.id}`);
            } catch (error) {
              logger.error(`Failed to trigger webhook:`, error);
            }
          }
        } catch (error) {
          logger.error(`Error processing email ${email.id}:`, error);
        }
      });

      await imapService.connectAll();
      logger.info('IMAP connections established');
    } else {
      logger.warn('No IMAP accounts configured');
    }

    logger.info('All services initialized successfully');
  } catch (error) {
    logger.error('Error initializing services:', error);
    process.exit(1);
  }
}

// Routes
app.use('/api/emails', emailRoutes(elasticsearchService, aiService, vectorService));
app.use('/api/agenda', agendaRoutes(vectorService));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Start server
async function startServer() {
  await initializeServices();

  app.listen(config.port, () => {
    logger.info(`Server running on port ${config.port}`);
  });
}

// Graceful shutdown
process.on('SIGTERM', async () => {
  logger.info('SIGTERM received, shutting down gracefully');
  if (imapService) {
    imapService.disconnectAll();
  }
  try {
    await vectorService.close();
  } catch (error) {
    // Ignore if vector service wasn't initialized
  }
  process.exit(0);
});

process.on('SIGINT', async () => {
  logger.info('SIGINT received, shutting down gracefully');
  if (imapService) {
    imapService.disconnectAll();
  }
  try {
    await vectorService.close();
  } catch (error) {
    // Ignore if vector service wasn't initialized
  }
  process.exit(0);
});

startServer().catch((error) => {
  logger.error('Failed to start server:', error);
  process.exit(1);
});

