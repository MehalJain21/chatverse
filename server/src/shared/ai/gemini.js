// server/src/shared/ai/gemini.js
import "../../config/env.js";
import { GoogleGenAI } from "@google/genai";
import { AppError } from "../errors/AppError.js";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const MODELS = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-3.8-flash"];

export async function askAI(prompt) {
  for (const model of MODELS) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: "low" },
          httpOptions: { timeout: 18000 },
        },
      });
      console.log("AI answered with:", model);
      return response.text;
    } catch (error) {
      console.error("GEMINI ERROR:", model, error.message);
    }
  }
  throw new AppError(503, "AI is busy. Please try again.");
}