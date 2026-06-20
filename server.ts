/**
 * Aurum Accounting - Financial & Tax Advisory Server
 * Precise, secure, editorial financial-advisory services.
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize Gemini Client safely
const getGeminiClient = (): GoogleGenAI | null => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    console.warn("GEMINI_API_KEY is not defined. Features using AI will run in mock mode.");
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Health Check API
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Tax & Bookkeeping Advisor Consultation Endpoint
app.post("/api/gemini/consult", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "No message provided." });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Fallback response for mock mode if API key is not present
      return res.json({
        text: "Greetings. I am Arthur, Senior Tax Advisor at Aurum Accounting. Note that we are currently operating in simulated service mode. \n\nBased on your query, we highly recommend maintaining pristine records. If you were requesting standard business entity setup, an S-Corporation tax election is generally optimal once your business nets over $75,000 annually. This allows you to pay yourself a 'reasonable salary' via W2 and distribute the remaining profits as distributions, avoiding self-employment tax on that portion. Please provide your actual Gemini API Key in 'Settings > Secrets' to activate real-time advisory.",
      });
    }

    // Set up standard chat history or single message with system instructions
    const systemInstruction = 
      "You are Arthur, the senior virtual tax advisor at Aurum Accounting, representing a prestige, high-end editorial accounting firm. " +
      "Your personality is extremely precise, authoritative, highly professional, polite, and unhurried. You give intelligent, actionable financial and tax advice. " +
      "Guide the user regarding tax efficiency, IRS regulations, deduction maximization, entity structural choices (LLC, S-Corp, C-Corp), bookkeeping best practices, and other accounting topics. " +
      "Provide complete, informative, well-formatted financial answers. Keep your answers beautifully structured and highly readable in Markdown format. " +
      "Include section titles, clean bullet points, or simple markdown tables where appropriate. Always maintain absolute professional rigor.";

    // Reconstruct conversation structure for the chats.create API
    const formattedHistory = (history || []).map((h: any) => ({
      role: h.role === "user" ? "user" : "model",
      parts: [{ text: h.content }],
    }));

    const chatInstance = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction,
      },
      history: formattedHistory,
    });

    const response = await chatInstance.sendMessage({
      message: message,
    });

    res.json({ text: response.text });
  } catch (err: any) {
    console.error("Gemini Consult Error:", err);
    res.status(500).json({ error: err.message || "Failed to process advisory message." });
  }
});

// AI Ledger and Receipts Analyzer (JSON Schema Output)
app.post("/api/gemini/analyze", async (req, res) => {
  try {
    const { ledgerText } = req.body;
    if (!ledgerText) {
      return res.status(400).json({ error: "Missing financial record data to analyze." });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Mock Response for secure standalone operation
      return res.json({
        summary: "SIMULATED INSIGHTS: High total overhead caught in office supplies. Consider amortizing software costs.",
        items: [
          { transaction: "Software subscription", amount: 1500, category: "Software & SaaS", confidenceScore: 98, reasoning: "Directly attributable to remote business ops under Section 162." },
          { transaction: "Client lunch at Aureole", amount: 320, category: "Meals (50% deductible)", confidenceScore: 85, reasoning: "Eligible for 50% deduction; ensure client details are documented." },
          { transaction: "Office desk setup", amount: 1200, category: "Office Equipment & Furniture", confidenceScore: 90, reasoning: "Subject to Section 179 immediate expensing election." }
        ],
        projectedSavings: 2820,
        unclassifiedCount: 0
      });
    }

    const systemInstruction = 
      "You are an elite CPA and financial forensic system. Analyze the raw text representing ledger entries, bank statement rows, or list of receipt logs. " +
      "Tax categorizations must adhere strictly to current IRS guidelines. Group, summarize, and identify key deductions, calculating their confidence levels and legal reasoning.";

    const prompt = `Analyze this list of transactions, extract deductuctions and provide precise tax recommendations:\n\n${ledgerText}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.STRING,
              description: "High-level professional executive summary of the entire ledger, pointing out anomalies or potential tax-saving actions.",
            },
            items: {
              type: Type.ARRAY,
              description: "Array of detected eligible business tax deductions found in the raw text.",
              items: {
                type: Type.OBJECT,
                properties: {
                  transaction: { type: Type.STRING, description: "Raw name/description of the transaction" },
                  amount: { type: Type.NUMBER, description: "Transaction amount" },
                  category: { type: Type.STRING, description: "Standard IRS deduction category (e.g., Office Supplies, Meals, Travel, Utilities, Software & SaaS, Advertising)" },
                  confidenceScore: { type: Type.INTEGER, description: "Confidence score (0 - 100) regarding tax deductibility" },
                  reasoning: { type: Type.STRING, description: "CPA-grade direct legal/strategic tax reasoning for tax deduction eligibility" },
                },
                required: ["transaction", "amount", "category", "confidenceScore", "reasoning"],
              },
            },
            projectedSavings: {
              type: Type.NUMBER,
              description: "Total estimated dollar amount of legal tax deductions discovered.",
            },
            unclassifiedCount: {
              type: Type.INTEGER,
              description: "Count of items that do not clearly fit standard IRS deductions or require closer human review.",
            },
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

// Configure Vite or Static Assets serving based on environment
async function initServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in development mode with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in production mode...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Aurum Accounting running on http://localhost:${PORT}`);
  });
}

initServer().catch((err) => {
  console.error("Failed to start Aurum Accounting Server:", err);
});
