import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini Client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
      throw new Error("GEMINI_API_KEY is not configured or contains placeholder.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Stock/Asset analysis endpoint
app.post("/api/analyze", async (req, res) => {
  const { symbol, name, lastPrice, chg, category } = req.body;

  if (!symbol) {
    return res.status(400).json({ error: "Symbol is required" });
  }

  try {
    const ai = getGeminiClient();
    
    const prompt = `You are a Senior Market Strategist at TradingView. Generate a professional, highly analytical, and concise technical/fundamental brief for the following financial asset:
Asset Ticker/Symbol: ${symbol}
Asset Name: ${name}
Current Price / Value: ${lastPrice}
Recent Change: ${chg}
Category: ${category || "General Markets"}

Please output your response strictly as a structured JSON object containing the following keys (do not add any markdown wrapping like \`\`\`json or backticks, return raw valid JSON):
{
  "ticker": "${symbol}",
  "sentiment": "Bullish" | "Bearish" | "Neutral",
  "technicalSummary": "A concise, elegant 2-sentence market outlook analyzing current levels and momentum.",
  "support": "Key support level (e.g. $140.50)",
  "resistance": "Key resistance level (e.g. $148.00)",
  "volatility": "High" | "Medium" | "Low",
  "aiSignal": "BUY" | "SELL" | "HOLD" | "ACCUMULATE",
  "analystNotes": [
    "First professional technical note regarding chart patterns or catalysts.",
    "Second professional note regarding volumes, market context, or macro triggers."
  ],
  "mockNews": {
    "title": "A highly realistic, fictional breaking news headline relevant to this asset.",
    "source": "TradingView Intelligence",
    "timestamp": "Just now",
    "summary": "A 1-2 sentence realistic news body detailing a fictional but plausible corporate event or macro data release affecting the price."
  }
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text || "{}";
    const cleanText = text.replace(/```json/gi, "").replace(/```/g, "").trim();
    const data = JSON.parse(cleanText);
    return res.json(data);

  } catch (error: any) {
    console.error("Gemini analysis error:", error);
    
    // Graceful fallback if Gemini API is missing or fails
    const mockSentiment = parseFloat(chg) >= 0 ? "Bullish" : "Bearish";
    const mockSignal = parseFloat(chg) > 2 ? "BUY" : parseFloat(chg) < -2 ? "SELL" : "HOLD";
    
    return res.json({
      ticker: symbol,
      sentiment: mockSentiment,
      technicalSummary: `Technical analysis for ${symbol} (${name}) indicates immediate consolidation around the ${lastPrice} mark. Market indicators suggest local stabilization with minor liquidity flows.`,
      support: `Local support detected near ${lastPrice ? (parseFloat(lastPrice.replace(/,/g, "")) * 0.97).toFixed(2) : "97.00"}`,
      resistance: `Immediate overhead resistance near ${lastPrice ? (parseFloat(lastPrice.replace(/,/g, "")) * 1.03).toFixed(2) : "103.00"}`,
      volatility: Math.abs(parseFloat(chg)) > 1.5 ? "High" : "Medium",
      aiSignal: mockSignal,
      analystNotes: [
        `Volume indicators are currently within historical averages. Recommended posture is tactical monitoring of ${symbol}.`,
        "RSI is neutral-neutral, allowing range-bound setups to play out before the next structural breakout."
      ],
      mockNews: {
        title: `${name} (${symbol}) registers steady volume amidst broader market rotation`,
        source: "Market Briefings",
        timestamp: "5m ago",
        summary: `Market participants are closely observing the ${lastPrice} pivot zone. Technical desks point to options positioning and end-of-month rebalancing as key short-term drivers.`
      },
      apiKeyMissing: true
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
