import axios from 'axios';
import { logger } from '../utils/logger';
import { config } from '../config';
import { Email } from '../types';

export class WebhookService {
  async triggerWebhook(email: Email): Promise<void> {
    try {
      if (!config.webhook.url) {
        logger.warn('Webhook URL not configured, skipping webhook');
        return;
      }

      const payload = {
        event: 'email.interested',
        timestamp: new Date().toISOString(),
        email: {
          id: email.id,
          account: email.account,
          folder: email.folder,
          subject: email.subject,
          from: email.from,
          to: email.to,
          date: email.date.toISOString(),
          category: email.category,
          body: email.textBody || email.body,
        },
      };

      await axios.post(config.webhook.url, payload, {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 10000,
      });

      logger.info(`Webhook triggered for email: ${email.id}`);
    } catch (error) {
      logger.error('Error triggering webhook:', error);
      // Don't throw - webhook failures shouldn't break the flow
    }
  }
}


