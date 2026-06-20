/**
 * Aurum Accounting - TypeScript Shared Types
 */

export interface Transaction {
  id: string;
  date: string;
  transaction: string;
  amount: number;
  category: string;
  confidenceScore: number;
  reasoning: string;
  eligible: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: string;
}

export interface EstimatorInput {
  grossRevenue: number;
  businessExpenses: number;
  state: string;
  entityType: "Sole Proprietorship" | "Single Member LLC" | "S-Corporation" | "C-Corporation";
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  detailedPoints: string[];
}
