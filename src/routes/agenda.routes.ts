import { Router, Request, Response } from 'express';
import { VectorService } from '../services/vector.service';
import { logger } from '../utils/logger';

export function agendaRoutes(vectorService: VectorService): Router {
  const router = Router();

  // Add product agenda
  router.post('/', async (req: Request, res: Response) => {
    try {
      const { content, metadata } = req.body;
      if (!content) {
        return res.status(400).json({ error: 'Content is required' });
      }

      const id = await vectorService.addProductAgenda(content, metadata);
      res.json({ id, message: 'Product agenda added successfully' });
    } catch (error) {
      logger.error('Error adding product agenda:', error);
      res.status(500).json({ error: 'Failed to add product agenda' });
    }
  });

  // Get all product agenda
  router.get('/', async (req: Request, res: Response) => {
    try {
      const agenda = await vectorService.getAllAgenda();
      res.json({ agenda });
    } catch (error) {
      logger.error('Error getting product agenda:', error);
      res.status(500).json({ error: 'Failed to get product agenda' });
    }
  });

  // Search similar agenda
  router.post('/search', async (req: Request, res: Response) => {
    try {
      const { query, limit } = req.body;
      if (!query) {
        return res.status(400).json({ error: 'Query is required' });
      }

      const results = await vectorService.searchSimilarAgenda(query, limit || 3);
      res.json({ results });
    } catch (error) {
      logger.error('Error searching agenda:', error);
      res.status(500).json({ error: 'Failed to search agenda' });
    }
  });

  return router;
}


