import { Client } from '@elastic/elasticsearch';
import { logger } from '../utils/logger';
import { Email, EmailSearchFilters } from '../types';
import { config } from '../config';

export class ElasticsearchService {
  private client: Client;
  private index: string;

  constructor() {
    this.client = new Client({
      node: config.elasticsearch.node,
    });
    this.index = config.elasticsearch.index;
  }

  async initialize(): Promise<void> {
    try {
      // Check if index exists
      const exists = await this.client.indices.exists({
        index: this.index,
      });

      if (!exists) {
        // Create index with mapping
        await this.client.indices.create({
          index: this.index,
          body: {
            mappings: {
              properties: {
                id: { type: 'keyword' },
                uid: { type: 'integer' },
                account: { type: 'keyword' },
                folder: { type: 'keyword' },
                subject: { 
                  type: 'text',
                  analyzer: 'standard',
                  fields: {
                    keyword: { type: 'keyword' }
                  }
                },
                from: { 
                  type: 'text',
                  fields: {
                    keyword: { type: 'keyword' }
                  }
                },
                to: { type: 'keyword' },
                cc: { type: 'keyword' },
                bcc: { type: 'keyword' },
                date: { type: 'date' },
                body: { 
                  type: 'text',
                  analyzer: 'standard'
                },
                htmlBody: { type: 'text' },
                textBody: { type: 'text' },
                category: { type: 'keyword' },
                threadId: { type: 'keyword' },
                inReplyTo: { type: 'keyword' },
                messageId: { type: 'keyword' },
              },
            },
          },
        });
        logger.info(`Created Elasticsearch index: ${this.index}`);
      } else {
        logger.info(`Elasticsearch index ${this.index} already exists`);
      }
    } catch (error) {
      logger.error('Error initializing Elasticsearch:', error);
      throw error;
    }
  }

  async indexEmail(email: Email): Promise<void> {
    try {
      await this.client.index({
        index: this.index,
        id: email.id,
        body: {
          ...email,
          date: email.date.toISOString(),
        },
      });
      logger.debug(`Indexed email: ${email.id}`);
    } catch (error) {
      logger.error(`Error indexing email ${email.id}:`, error);
      throw error;
    }
  }

  async updateEmailCategory(emailId: string, category: string): Promise<void> {
    try {
      await this.client.update({
        index: this.index,
        id: emailId,
        body: {
          doc: {
            category,
          },
        },
      });
      logger.debug(`Updated category for email: ${emailId}`);
    } catch (error) {
      logger.error(`Error updating email category ${emailId}:`, error);
      throw error;
    }
  }

  async searchEmails(query: string, filters: EmailSearchFilters = {}, from: number = 0, size: number = 20): Promise<{ emails: Email[]; total: number }> {
    try {
      const must: any[] = [];
      const should: any[] = [];

      // Text search
      if (query) {
        should.push(
          { match: { subject: query } },
          { match: { body: query } },
          { match: { from: query } }
        );
      }

      // Filters
      if (filters.account) {
        must.push({ term: { account: filters.account } });
      }

      if (filters.folder) {
        must.push({ term: { folder: filters.folder } });
      }

      if (filters.category) {
        must.push({ term: { category: filters.category } });
      }

      if (filters.from) {
        must.push({ match: { 'from.keyword': filters.from } });
      }

      if (filters.subject) {
        must.push({ match: { subject: filters.subject } });
      }

      if (filters.dateFrom || filters.dateTo) {
        const dateRange: any = {};
        if (filters.dateFrom) {
          dateRange.gte = filters.dateFrom.toISOString();
        }
        if (filters.dateTo) {
          dateRange.lte = filters.dateTo.toISOString();
        }
        must.push({ range: { date: dateRange } });
      }

      const searchBody: any = {
        query: {
          bool: {
            must,
          },
        },
        sort: [
          { date: { order: 'desc' } },
        ],
        from,
        size,
      };

      if (should.length > 0) {
        searchBody.query.bool.should = should;
        searchBody.query.bool.minimum_should_match = 1;
      }

      const response = await this.client.search({
        index: this.index,
        body: searchBody,
      });

      const emails: Email[] = ((response as any).hits?.hits || []).map((hit: any) => {
        const source = hit._source;
        return {
          ...source,
          date: new Date(source.date),
        };
      });

      const total = (response as any).hits?.total;
      const totalValue = typeof total === 'object' ? total?.value : total;

      return {
        emails,
        total: totalValue || 0,
      };
    } catch (error) {
      logger.error('Error searching emails:', error);
      throw error;
    }
  }

  async getEmailById(emailId: string): Promise<Email | null> {
    try {
      const response = await this.client.get({
        index: this.index,
        id: emailId,
      });

      const source = (response as any)._source;
      return {
        ...source,
        date: new Date(source.date),
      };
    } catch (error: any) {
      if (error.statusCode === 404) {
        return null;
      }
      logger.error(`Error getting email ${emailId}:`, error);
      throw error;
    }
  }

  async getAccounts(): Promise<string[]> {
    try {
      const response = await this.client.search({
        index: this.index,
        body: {
          size: 0,
          aggs: {
            accounts: {
              terms: {
                field: 'account',
                size: 100,
              },
            },
          },
        },
      });

      return ((response as any).aggregations?.accounts?.buckets || []).map((bucket: any) => bucket.key);
    } catch (error) {
      logger.error('Error getting accounts:', error);
      return [];
    }
  }

  async getFolders(account?: string): Promise<string[]> {
    try {
      const body: any = {
        size: 0,
        aggs: {
          folders: {
            terms: {
              field: 'folder',
              size: 100,
            },
          },
        },
      };

      if (account) {
        body.query = {
          term: { account },
        };
      }

      const response = await this.client.search({
        index: this.index,
        body,
      });

      return ((response as any).aggregations?.folders?.buckets || []).map((bucket: any) => bucket.key);
    } catch (error) {
      logger.error('Error getting folders:', error);
      return [];
    }
  }
}

