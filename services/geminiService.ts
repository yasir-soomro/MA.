import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

// Helper to get client safely
const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY not found in environment variables");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateChatResponse = async (
  userMessage: string,
  history: { role: 'user' | 'model'; text: string }[]
): Promise<string> => {
  const client = getClient();
  
  if (!client) {
    return "I am currently in demo mode (API Key missing). I would normally answer: " + userMessage;
  }

  try {
    const model = client.models;
    
    // Construct history for context
    // We map our simplified history to the format required if we were using a Chat session,
    // but here for simplicity with generateContent, we'll append history to the prompt or use system instructions.
    // For best results with single-turn or simple multi-turn without maintaining a heavy chat object state:
    
    // Use gemini-3-flash-preview for speed and efficiency
    const response = await model.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({
            role: h.role,
            parts: [{ text: h.text }]
        })),
        {
          role: 'user',
          parts: [{ text: userMessage }]
        }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        maxOutputTokens: 300,
        temperature: 0.7
      }
    });

    return response.text || "I'm thinking, but I couldn't formulate a response right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered an error processing your request. Please try again later.";
  }
};