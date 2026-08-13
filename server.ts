import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API endpoint for AI-powered AstroPath Journey Generation
app.post("/api/generate-journey", async (req, res) => {
  try {
    const { concern, astrologerName, userName } = req.body;

    if (!concern) {
      return res.status(400).json({ error: "Concern is required" });
    }

    const prompt = `You are an expert Vedic astrologer and product strategist for AstroLive. A user named ${userName || 'Priya'} just completed a 15-minute consultation with Astrologer ${astrologerName || 'Kavita'} regarding the following life concern: "${concern}".
    
    Generate a JSON response representing a 30-day AstroPath post-consultation journey plan with the following exact structure:
    {
      "summary": "A 2-sentence empathetic professional astrological summary of the consultation.",
      "keyGuidance": "The core astrological recommendation or transit alignment (e.g., Jupiter in 10th house, Saturn direct).",
      "milestones": [
        { "day": "Day 1", "title": "Initial Alignment", "description": "Setting intention and reviewing immediate readiness." },
        { "day": "Day 7", "title": "Milestone 1", "description": "First review of tactical action steps." },
        { "day": "Day 15", "title": "Planetary Gate", "description": "Key transit alignment window." },
        { "day": "Day 30", "title": "Journey Review", "description": "Outcome evaluation and follow-up consultation." }
      ],
      "checkInQuestion": "A targeted 45-second micro reflection question for Day 1 related to this specific concern.",
      "planetaryNudge": "A relevant astrological transit alert (e.g., Mercury in Virgo or Saturn direct) tailored to this concern."
    }
    
    Return ONLY valid JSON without markdown formatting blocks.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.7,
      }
    });

    const text = response.text || "{}";
    const journeyData = JSON.parse(text);

    res.json({ success: true, journey: journeyData });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ 
      error: "Failed to generate AI journey plan", 
      details: error.message || String(error) 
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AstroPath Server running on http://localhost:${PORT}`);
  });
}

startServer();
