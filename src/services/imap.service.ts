import Imap from 'imap';
import { simpleParser } from 'mailparser';
import { EventEmitter } from 'events';
import { logger } from '../utils/logger';
import { Email, IMAPAccount } from '../types';

export class IMAPService extends EventEmitter {
  private connections: Map<string, Imap> = new Map();
  private accounts: IMAPAccount[];

  constructor(accounts: IMAPAccount[]) {
    super();
    this.accounts = accounts;
  }

  async connectAll(): Promise<void> {
    for (const account of this.accounts) {
      try {
        await this.connect(account);
      } catch (error) {
        logger.error(`Failed to connect to ${account.email}:`, error);
      }
    }
  }

  private async connect(account: IMAPAccount): Promise<void> {
    return new Promise((resolve, reject) => {
      const imap = new Imap({
        user: account.email,
        password: account.password,
        host: account.host,
        port: account.port,
        tls: account.tls,
        tlsOptions: { rejectUnauthorized: false },
      });

      imap.once('ready', async () => {
        logger.info(`Connected to IMAP: ${account.email}`);
        this.connections.set(account.email, imap);
        
        try {
          // Fetch last 30 days of emails
          await this.fetchHistoricalEmails(imap, account);
          
          // Set up IDLE for real-time updates
          await this.setupIdle(imap, account);
          
          resolve();
        } catch (error) {
          logger.error(`Error setting up ${account.email}:`, error);
          reject(error);
        }
      });

      imap.once('error', (err: Error) => {
        logger.error(`IMAP error for ${account.email}:`, err);
        reject(err);
      });

      imap.once('end', () => {
        logger.info(`IMAP connection ended for ${account.email}`);
        this.connections.delete(account.email);
      });

      imap.connect();
    });
  }

  private async fetchHistoricalEmails(imap: Imap, account: IMAPAccount): Promise<void> {
    return new Promise((resolve, reject) => {
      imap.openBox('INBOX', true, (err, box) => {
        if (err) {
          logger.error(`Error opening INBOX for ${account.email}:`, err);
          return reject(err);
        }

        // Calculate date 30 days ago
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const searchCriteria = ['SINCE', thirtyDaysAgo];

        imap.search(searchCriteria, (err, results) => {
          if (err) {
            logger.error(`Error searching emails for ${account.email}:`, err);
            return reject(err);
          }

          if (!results || results.length === 0) {
            logger.info(`No emails found for ${account.email}`);
            return resolve();
          }

          logger.info(`Found ${results.length} emails for ${account.email}`);

          const fetch = imap.fetch(results, {
            bodies: '',
            struct: true,
          });

          let processedCount = 0;

          fetch.on('message', (msg, seqno) => {
            let emailData = '';
            let attributes: any;

            msg.on('body', (stream) => {
              stream.on('data', (chunk) => {
                emailData += chunk.toString('utf8');
              });
            });

            msg.once('attributes', (attrs) => {
              attributes = attrs;
            });

            msg.once('end', async () => {
              try {
                const parsed = await simpleParser(emailData);
                const email: Email = {
                  id: `${account.email}-${attributes.uid}`,
                  uid: attributes.uid,
                  account: account.email,
                  folder: 'INBOX',
                  subject: parsed.subject || '(No Subject)',
                  from: parsed.from?.text || '',
                  to: parsed.to ? (Array.isArray(parsed.to) ? parsed.to.map((t: any) => t.text || (t.value && t.value[0]?.address) || '') : [parsed.to.text || (parsed.to.value && parsed.to.value[0]?.address) || '']) : [],
                  cc: parsed.cc ? (Array.isArray(parsed.cc) ? parsed.cc.map((c: any) => c.text || (c.value && c.value[0]?.address) || '') : [parsed.cc.text || (parsed.cc.value && parsed.cc.value[0]?.address) || '']) : [],
                  bcc: parsed.bcc ? (Array.isArray(parsed.bcc) ? parsed.bcc.map((b: any) => b.text || (b.value && b.value[0]?.address) || '') : [parsed.bcc.text || (parsed.bcc.value && parsed.bcc.value[0]?.address) || '']) : [],
                  date: parsed.date || new Date(),
                  body: parsed.text || '',
                  htmlBody: parsed.html || undefined,
                  textBody: parsed.text || undefined,
                  messageId: parsed.messageId,
                  inReplyTo: parsed.inReplyTo,
                  threadId: parsed.inReplyTo || parsed.messageId,
                };

                this.emit('email', email);
                processedCount++;

                if (processedCount === results.length) {
                  logger.info(`Processed ${processedCount} historical emails for ${account.email}`);
                  resolve();
                }
              } catch (parseError) {
                logger.error(`Error parsing email for ${account.email}:`, parseError);
                processedCount++;
                if (processedCount === results.length) {
                  resolve();
                }
              }
            });
          });

          fetch.once('error', (err) => {
            logger.error(`Error fetching emails for ${account.email}:`, err);
            reject(err);
          });
        });
      });
    });
  }

  private async setupIdle(imap: Imap, account: IMAPAccount): Promise<void> {
    return new Promise((resolve) => {
      // Open INBOX and set up IDLE
      imap.openBox('INBOX', false, (err) => {
        if (err) {
          logger.error(`Error opening INBOX for IDLE on ${account.email}:`, err);
          return resolve();
        }

        // Set up mail event listener (IDLE is handled automatically by node-imap)
        imap.on('mail', async () => {
          logger.info(`New mail detected for ${account.email}`);
          await this.fetchNewEmails(imap, account);
        });

        logger.info(`IDLE mode set up for ${account.email} (listening for new mail)`);
        resolve();
      });
    });
  }

  private async fetchNewEmails(imap: Imap, account: IMAPAccount): Promise<void> {
    return new Promise((resolve) => {
      // node-imap automatically handles IDLE pause/resume during operations
      imap.search(['UNSEEN'], (err, results) => {
        if (err || !results || results.length === 0) {
          return resolve();
        }

        const fetch = imap.fetch(results, {
          bodies: '',
          struct: true,
        });

        fetch.on('message', (msg) => {
          let emailData = '';
          let attributes: any;

          msg.on('body', (stream) => {
            stream.on('data', (chunk) => {
              emailData += chunk.toString('utf8');
            });
          });

          msg.once('attributes', (attrs) => {
            attributes = attrs;
          });

          msg.once('end', async () => {
            try {
              const parsed = await simpleParser(emailData);
              const email: Email = {
                id: `${account.email}-${attributes.uid}`,
                uid: attributes.uid,
                account: account.email,
                folder: 'INBOX',
                subject: parsed.subject || '(No Subject)',
                from: parsed.from?.text || '',
                to: parsed.to ? (Array.isArray(parsed.to) ? parsed.to.map((t: any) => t.text || (t.value && t.value[0]?.address) || '') : [parsed.to.text || (parsed.to.value && parsed.to.value[0]?.address) || '']) : [],
                cc: parsed.cc ? (Array.isArray(parsed.cc) ? parsed.cc.map((c: any) => c.text || (c.value && c.value[0]?.address) || '') : [parsed.cc.text || (parsed.cc.value && parsed.cc.value[0]?.address) || '']) : [],
                bcc: parsed.bcc ? (Array.isArray(parsed.bcc) ? parsed.bcc.map((b: any) => b.text || (b.value && b.value[0]?.address) || '') : [parsed.bcc.text || (parsed.bcc.value && parsed.bcc.value[0]?.address) || '']) : [],
                date: parsed.date || new Date(),
                body: parsed.text || '',
                htmlBody: parsed.html || undefined,
                textBody: parsed.text || undefined,
                messageId: parsed.messageId,
                inReplyTo: parsed.inReplyTo,
                threadId: parsed.inReplyTo || parsed.messageId,
              };

              this.emit('email', email);
            } catch (parseError) {
              logger.error(`Error parsing new email for ${account.email}:`, parseError);
            }
          });
        });

        fetch.once('end', () => {
          resolve();
        });
      });
    });
  }

  disconnectAll(): void {
    for (const [email, imap] of this.connections) {
      imap.end();
    }
    this.connections.clear();
  }
}

