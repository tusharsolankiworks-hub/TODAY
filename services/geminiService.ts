import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const solveMathWithGemini = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a helpful math assistant. Solve the following math problem or question. 
      Keep the answer concise. If it is a direct calculation, provide the result. 
      If it requires explanation, keep it brief and clear.
      
      Problem: ${prompt}`,
      config: {
        systemInstruction: "You are a precise calculator assistant. Prioritize numerical accuracy.",
      }
    });

    return response.text || "I couldn't solve that right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI service.";
  }
};