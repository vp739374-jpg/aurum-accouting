/**
 * Aurum Accounting - Firebase Cloud Functions
 * Wraps the Express server for Firebase Hosting + Functions deployment.
 */

import * as functions from "firebase-functions";
import express from "express";
import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini Client safely
const getGeminiClient = (): GoogleGenAI | null => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    console.warn("GEMINI_API_KEY is not defined. Features using AI will run in mock mode.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

const app = express();
app.use(express.json({ limit: "10mb" }));

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Tax & Bookkeeping Advisor Consultation Endpoint
app.post("/api/gemini/consult", async (req, res): Promise<void> => {
  try {
    const { message, history } = req.body;
    if (!message) {
      res.status(400).json({ error: "No message provided." });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.json({
        text: "Greetings. I am Arthur, Senior Tax Advisor at Aurum Accounting. Note that we are currently operating in simulated service mode. \n\nBased on your query, we highly recommend maintaining pristine records. If you were requesting standard business entity setup, an S-Corporation tax election is generally optimal once your business nets over $75,000 annually. This allows you to pay yourself a 'reasonable salary' via W2 and distribute the remaining profits as distributions, avoiding self-employment tax on that portion. Please configure your GEMINI_API_KEY in Firebase environment config to activate real-time advisory.",
      });
      return;
    }

    const systemInstruction =
      "You are Arthur, the senior virtual tax advisor at Aurum Accounting, representing a prestige, high-end editorial accounting firm. " +
      "Your personality is extremely precise, authoritative, highly professional, polite, and unhurried. You give intelligent, actionable financial and tax advice. " +
      "Guide the user regarding tax efficiency, IRS regulations, deduction maximization, entity structural choices (LLC, S-Corp, C-Corp), bookkeeping best practices, and other accounting topics. " +
      "Provide complete, informative, well-formatted financial answers. Keep your answers beautifully structured and highly readable in Markdown format. " +
      "Include section titles, clean bullet points, or simple markdown tables where appropriate. Always maintain absolute professional rigor.";

    const formattedHistory = (history || []).map((h: any) => ({
      role: h.role === "user" ? "user" : "model",
      parts: [{ text: h.content }],
    }));

    const chatInstance = ai.chats.create({
      model: "gemini-3.5-flash",
      config: { systemInstruction },
      history: formattedHistory,
    });

    const response = await chatInstance.sendMessage({ message });
    res.json({ text: response.text });
  } catch (err: any) {
    console.error("Gemini Consult Error:", err);
    res.status(500).json({ error: err.message || "Failed to process advisory message." });
  }
});

// AI Ledger and Receipts Analyzer
app.post("/api/gemini/analyze", async (req, res): Promise<void> => {
  try {
    const { ledgerText } = req.body;
    if (!ledgerText) {
      res.status(400).json({ error: "Missing financial record data to analyze." });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.json({
        summary: "SIMULATED INSIGHTS: High total overhead caught in office supplies. Consider amortizing software costs.",
        items: [
          { transaction: "Software subscription", amount: 1500, category: "Software & SaaS", confidenceScore: 98, reasoning: "Directly attributable to remote business ops under Section 162." },
          { transaction: "Client lunch at Aureole", amount: 320, category: "Meals (50% deductible)", confidenceScore: 85, reasoning: "Eligible for 50% deduction; ensure client details are documented." },
          { transaction: "Office desk setup", amount: 1200, category: "Office Equipment & Furniture", confidenceScore: 90, reasoning: "Subject to Section 179 immediate expensing election." },
        ],
        projectedSavings: 2820,
        unclassifiedCount: 0,
      });
      return;
    }

    const systemInstruction =
      "You are an elite CPA and financial forensic system. Analyze the raw text representing ledger entries, bank statement rows, or list of receipt logs. " +
      "Tax categorizations must adhere strictly to current IRS guidelines. Group, summarize, and identify key deductions, calculating their confidence levels and legal reasoning.";

    const prompt = `Analyze this list of transactions, extract deductions and provide precise tax recommendations:\n\n${ledgerText}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "High-level professional executive summary of the entire ledger, pointing out anomalies or potential tax-saving actions." },
            items: {
              type: Type.ARRAY,
              description: "Array of detected eligible business tax deductions found in the raw text.",
              items: {
                type: Type.OBJECT,
                properties: {
                  transaction: { type: Type.STRING, description: "Raw name/description of the transaction" },
                  amount: { type: Type.NUMBER, description: "Transaction amount" },
                  category: { type: Type.STRING, description: "Standard IRS deduction category" },
                  confidenceScore: { type: Type.INTEGER, description: "Confidence score (0-100) regarding tax deductibility" },
                  reasoning: { type: Type.STRING, description: "CPA-grade direct legal/strategic tax reasoning" },
                },
                required: ["transaction", "amount", "category", "confidenceScore", "reasoning"],
              },
            },
            projectedSavings: { type: Type.NUMBER, description: "Total estimated dollar amount of legal tax deductions discovered." },
            unclassifiedCount: { type: Type.INTEGER, description: "Count of items that require closer human review." },
          },
          required: ["summary", "items", "projectedSavings", "unclassifiedCount"],
        },
      },
    });

    const parsedData = JSON.parse(response.text?.trim() || "{}");
    res.json(parsedData);
  } catch (err: any) {
    console.error("Gemini Analysis Error:", err);
    res.status(500).json({ error: err.message || "Failed to analyze financial ledger." });
  }
});

// Export the Express app as a Firebase Cloud Function
export const api = functions.https.onRequest(app);
