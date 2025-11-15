import { WebClient } from '@slack/web-api';
import { logger } from '../utils/logger';
import { config } from '../config';
import { Email } from '../types';

export class SlackService {
  private client: WebClient;

  constructor() {
    this.client = new WebClient(config.slack.botToken);
  }

  async sendNotification(email: Email): Promise<void> {
    try {
      if (!config.slack.botToken || !config.slack.channelId) {
        logger.warn('Slack not configured, skipping notification');
        return;
      }

      const message = {
        channel: config.slack.channelId,
        text: `🎯 New Interested Email Received!`,
        blocks: [
          {
            type: 'header',
            text: {
              type: 'plain_text',
              text: '🎯 New Interested Email',
            },
          },
          {
            type: 'section',
            fields: [
              {
                type: 'mrkdwn',
                text: `*From:*\n${email.from}`,
              },
              {
                type: 'mrkdwn',
                text: `*Account:*\n${email.account}`,
              },
              {
                type: 'mrkdwn',
                text: `*Subject:*\n${email.subject}`,
              },
              {
                type: 'mrkdwn',
                text: `*Date:*\n${email.date.toLocaleString()}`,
              },
            ],
          },
          {
            type: 'section',
            text: {
              type: 'mrkdwn',
              text: `*Preview:*\n${email.textBody?.substring(0, 200) || email.body.substring(0, 200)}...`,
            },
          },
        ],
      };

      await this.client.chat.postMessage(message);
      logger.info(`Slack notification sent for email: ${email.id}`);
    } catch (error) {
      logger.error('Error sending Slack notification:', error);
      throw error;
    }
  }
}


