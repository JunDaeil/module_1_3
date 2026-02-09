
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getPortfolioInsights = async (assets: any[]) => {
  if (!API_KEY) return "AI insights are unavailable without an API key.";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const model = 'gemini-3-flash-preview';
    
    const assetSummary = assets.map(a => `${a.name} (${a.symbol}): $${a.price}, ${a.changeToday}% Today`).join(', ');
    const prompt = `Act as a senior financial advisor. Analyze this portfolio briefly in 2 sentences: ${assetSummary}. Focus on risks and opportunities based on today's performance.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "No insights available at the moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Failed to fetch AI insights.";
  }
};
