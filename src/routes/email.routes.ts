import { Router, Request, Response } from 'express';
import { ElasticsearchService } from '../services/elasticsearch.service';
import { AIService } from '../services/ai.service';
import { VectorService } from '../services/vector.service';
import { EmailSearchFilters, EmailCategory } from '../types';
import { logger } from '../utils/logger';

export function emailRoutes(
  elasticsearchService: ElasticsearchService,
  aiService: AIService,
  vectorService: VectorService
): Router {
  const router = Router();

  // Search emails
  router.get('/search', async (req: Request, res: Response) => {
    try {
      const query = req.query.q as string || '';
      const account = req.query.account as string;
      const folder = req.query.folder as string;
      const category = req.query.category as EmailCategory;
      const from = req.query.from as string;
      const subject = req.query.subject as string;
      const dateFrom = req.query.dateFrom ? new Date(req.query.dateFrom as string) : undefined;
      const dateTo = req.query.dateTo ? new Date(req.query.dateTo as string) : undefined;
      const page = parseInt(req.query.page as string || '1', 10);
      const size = parseInt(req.query.size as string || '20', 10);

      const filters: EmailSearchFilters = {
        account,
        folder,
        category,
        from,
        subject,
        dateFrom,
        dateTo,
      };

      const result = await elasticsearchService.searchEmails(
        query,
        filters,
        (page - 1) * size,
        size
      );

      res.json({
        emails: result.emails,
        total: result.total,
        page,
        size,
        totalPages: Math.ceil(result.total / size),
      });
    } catch (error) {
      logger.error('Error searching emails:', error);
      res.status(500).json({ error: 'Failed to search emails' });
    }
  });

  // Get email by ID
  router.get('/:id', async (req: Request, res: Response) => {
    try {
      const email = await elasticsearchService.getEmailById(req.params.id);
      if (!email) {
        return res.status(404).json({ error: 'Email not found' });
      }
      res.json(email);
    } catch (error) {
      logger.error('Error getting email:', error);
      res.status(500).json({ error: 'Failed to get email' });
    }
  });

  // Get all accounts
  router.get('/accounts/list', async (req: Request, res: Response) => {
    try {
      const accounts = await elasticsearchService.getAccounts();
      res.json({ accounts });
    } catch (error) {
      logger.error('Error getting accounts:', error);
      res.status(500).json({ error: 'Failed to get accounts' });
    }
  });

  // Get folders
  router.get('/folders/list', async (req: Request, res: Response) => {
    try {
      const account = req.query.account as string;
      const folders = await elasticsearchService.getFolders(account);
      res.json({ folders });
    } catch (error) {
      logger.error('Error getting folders:', error);
      res.status(500).json({ error: 'Failed to get folders' });
    }
  });

  // Update email category
  router.patch('/:id/category', async (req: Request, res: Response) => {
    try {
      const { category } = req.body;
      if (!category) {
        return res.status(400).json({ error: 'Category is required' });
      }

      const validCategories: EmailCategory[] = [
        'Interested',
        'Meeting Booked',
        'Not Interested',
        'Spam',
        'Out of Office',
        'Uncategorized',
      ];

      if (!validCategories.includes(category)) {
        return res.status(400).json({ error: 'Invalid category' });
      }

      await elasticsearchService.updateEmailCategory(req.params.id, category);
      res.json({ message: 'Category updated successfully' });
    } catch (error) {
      logger.error('Error updating category:', error);
      res.status(500).json({ error: 'Failed to update category' });
    }
  });

  // Get suggested reply
  router.post('/:id/suggest-reply', async (req: Request, res: Response) => {
    try {
      const email = await elasticsearchService.getEmailById(req.params.id);
      if (!email) {
        return res.status(404).json({ error: 'Email not found' });
      }

      // Get relevant agenda context using RAG (if vector service is available)
      let context = '';
      try {
        const query = `${email.subject} ${email.textBody || email.body}`;
        const similarAgenda = await vectorService.searchSimilarAgenda(query, 3);

        // Combine agenda context
        context = similarAgenda
          .map(agenda => agenda.content)
          .join('\n\n');
      } catch (error) {
        logger.warn('Vector service not available, using default context');
      }

      if (!context) {
        return res.status(404).json({ error: 'No product agenda found. Please set up PostgreSQL with pgvector and add agenda first.' });
      }

      // Generate suggested reply
      const suggestedReply = await aiService.suggestReply(email, context);

      res.json({
        emailId: email.id,
        suggestedText: suggestedReply,
        confidence: 0.85, // Placeholder confidence score
      });
    } catch (error) {
      logger.error('Error generating suggested reply:', error);
      res.status(500).json({ error: 'Failed to generate suggested reply' });
    }
  });

  return router;
}


