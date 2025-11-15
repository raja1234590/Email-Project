import OpenAI from 'openai';
import { logger } from '../utils/logger';
import { config } from '../config';
import { Email, EmailCategory } from '../types';

export class AIService {
  private openai: OpenAI;

  constructor() {
    this.openai = new OpenAI({
      apiKey: config.openai.apiKey,
    });
  }

  async categorizeEmail(email: Email): Promise<EmailCategory> {
    try {
      const prompt = `Categorize the following email into one of these categories:
- Interested: The sender shows interest, wants to proceed, or asks for more information
- Meeting Booked: The email mentions a scheduled meeting, appointment, or call
- Not Interested: The sender explicitly declines or shows no interest
- Spam: Unsolicited promotional content, scams, or irrelevant messages
- Out of Office: Automated out-of-office replies or vacation notices

Email Subject: ${email.subject}
Email From: ${email.from}
Email Body: ${email.textBody || email.body.substring(0, 1000)}

Respond with ONLY the category name, nothing else.`;

      const response = await this.openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are an email categorization assistant. Respond with only the category name.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.3,
        max_tokens: 20,
      });

      const category = response.choices[0]?.message?.content?.trim() as EmailCategory;
      
      // Validate category
      const validCategories: EmailCategory[] = [
        'Interested',
        'Meeting Booked',
        'Not Interested',
        'Spam',
        'Out of Office',
      ];

      if (validCategories.includes(category)) {
        return category;
      }

      logger.warn(`Invalid category returned: ${category}, defaulting to Uncategorized`);
      return 'Uncategorized';
    } catch (error) {
      logger.error('Error categorizing email:', error);
      return 'Uncategorized';
    }
  }

  async suggestReply(email: Email, context: string): Promise<string> {
    try {
      const prompt = `You are an AI assistant helping to craft email replies based on the product/outreach agenda.

Product/Outreach Agenda:
${context}

Email received:
Subject: ${email.subject}
From: ${email.from}
Body: ${email.textBody || email.body}

Generate a professional, helpful reply that:
1. Acknowledges the sender's message
2. Incorporates relevant information from the product/outreach agenda
3. Is concise and actionable
4. Maintains a professional tone

Reply:`;

      const response = await this.openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a professional email assistant that crafts helpful, context-aware replies.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 500,
      });

      return response.choices[0]?.message?.content?.trim() || '';
    } catch (error) {
      logger.error('Error generating reply suggestion:', error);
      throw error;
    }
  }
}


