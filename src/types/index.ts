export interface IMAPAccount {
  email: string;
  password: string;
  host: string;
  port: number;
  tls: boolean;
}

export interface Email {
  id: string;
  uid: number;
  account: string;
  folder: string;
  subject: string;
  from: string;
  to: string[];
  cc?: string[];
  bcc?: string[];
  date: Date;
  body: string;
  htmlBody?: string;
  textBody?: string;
  attachments?: EmailAttachment[];
  category?: EmailCategory;
  threadId?: string;
  inReplyTo?: string;
  messageId?: string;
}

export interface EmailAttachment {
  filename: string;
  contentType: string;
  size: number;
  content: Buffer;
}

export type EmailCategory = 
  | 'Interested' 
  | 'Meeting Booked' 
  | 'Not Interested' 
  | 'Spam' 
  | 'Out of Office'
  | 'Uncategorized';

export interface EmailSearchFilters {
  account?: string;
  folder?: string;
  category?: EmailCategory;
  from?: string;
  subject?: string;
  dateFrom?: Date;
  dateTo?: Date;
}

export interface SuggestedReply {
  emailId: string;
  suggestedText: string;
  confidence: number;
}

export interface ProductAgenda {
  id: string;
  content: string;
  metadata?: Record<string, any>;
}


