import { Pool } from 'pg';
import OpenAI from 'openai';
import { logger } from '../utils/logger';
import { config } from '../config';
import { ProductAgenda } from '../types';

export class VectorService {
  private pool: Pool;
  private openai: OpenAI;

  constructor() {
    this.pool = new Pool({
      connectionString: config.database.url,
    });
    this.openai = new OpenAI({
      apiKey: config.openai.apiKey,
    });
  }

  async initialize(): Promise<void> {
    try {
      // Enable pgvector extension
      await this.pool.query('CREATE EXTENSION IF NOT EXISTS vector');

      // Create table for product agenda
      await this.pool.query(`
        CREATE TABLE IF NOT EXISTS product_agenda (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          content TEXT NOT NULL,
          embedding vector(1536),
          metadata JSONB,
          created_at TIMESTAMP DEFAULT NOW()
        )
      `);

      // Create index for vector similarity search
      await this.pool.query(`
        CREATE INDEX IF NOT EXISTS product_agenda_embedding_idx 
        ON product_agenda 
        USING ivfflat (embedding vector_cosine_ops)
        WITH (lists = 100)
      `);

      logger.info('Vector database initialized');
    } catch (error) {
      logger.error('Error initializing vector database:', error);
      throw error;
    }
  }

  async addProductAgenda(content: string, metadata?: Record<string, any>): Promise<string> {
    try {
      // Generate embedding
      const embedding = await this.generateEmbedding(content);

      // Format embedding as pgvector expects: '[1,2,3]' format
      const embeddingString = '[' + embedding.join(',') + ']';

      const result = await this.pool.query(
        `INSERT INTO product_agenda (content, embedding, metadata) 
         VALUES ($1, $2::vector, $3) 
         RETURNING id`,
        [content, embeddingString, metadata ? JSON.stringify(metadata) : null]
      );

      const id = result.rows[0].id;
      logger.info(`Added product agenda with id: ${id}`);
      return id;
    } catch (error) {
      logger.error('Error adding product agenda:', error);
      throw error;
    }
  }

  async searchSimilarAgenda(query: string, limit: number = 3): Promise<ProductAgenda[]> {
    try {
      // Generate embedding for query
      const queryEmbedding = await this.generateEmbedding(query);

      // Format embedding as pgvector expects: '[1,2,3]' format
      const embeddingString = '[' + queryEmbedding.join(',') + ']';

      // Search for similar content using cosine similarity
      const result = await this.pool.query(
        `SELECT id, content, metadata,
         1 - (embedding <=> $1::vector) as similarity
         FROM product_agenda
         ORDER BY embedding <=> $1::vector
         LIMIT $2`,
        [embeddingString, limit]
      );

      return result.rows.map((row: any) => ({
        id: row.id,
        content: row.content,
        metadata: row.metadata,
      }));
    } catch (error) {
      logger.error('Error searching similar agenda:', error);
      throw error;
    }
  }

  private async generateEmbedding(text: string): Promise<number[]> {
    try {
      const response = await this.openai.embeddings.create({
        model: 'text-embedding-ada-002',
        input: text,
      });

      return response.data[0].embedding;
    } catch (error) {
      logger.error('Error generating embedding:', error);
      throw error;
    }
  }

  async getAllAgenda(): Promise<ProductAgenda[]> {
    try {
      const result = await this.pool.query(
        'SELECT id, content, metadata FROM product_agenda ORDER BY created_at DESC'
      );

      return result.rows.map((row: any) => ({
        id: row.id,
        content: row.content,
        metadata: row.metadata,
      }));
    } catch (error) {
      logger.error('Error getting all agenda:', error);
      throw error;
    }
  }

  async close(): Promise<void> {
    await this.pool.end();
  }
}

