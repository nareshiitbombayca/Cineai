import { GoogleGenAI, Type } from "@google/genai";
import { Movie } from "../types";

const apiKey = process.env.GEMINI_API_KEY;

export async function getAIRecommendations(prompt: string): Promise<{ movies: Movie[], reasoning: string }> {
  if (!apiKey) {
    throw new Error("Gemini API key is missing");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `You are a cinematic expert. Based on the user's request: "${prompt}", recommend 6 movies. 
    Provide the response in JSON format matching the schema. 
    For images, use placeholders like "https://picsum.photos/seed/[movie-title-slug]/400/600" for posterUrl and "https://picsum.photos/seed/[movie-title-slug]/1920/1080" for backdropUrl.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          reasoning: {
            type: Type.STRING,
            description: "A short explanation of why these movies were recommended."
          },
          movies: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                rating: { type: Type.NUMBER },
                year: { type: Type.NUMBER },
                genre: { type: Type.ARRAY, items: { type: Type.STRING } },
                posterUrl: { type: Type.STRING },
                backdropUrl: { type: Type.STRING },
                duration: { type: Type.STRING },
                cast: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["id", "title", "description", "rating", "year", "genre", "posterUrl", "backdropUrl", "duration", "cast"]
            }
          }
        },
        required: ["movies", "reasoning"]
      }
    }
  });

  const result = JSON.parse(response.text || "{}");
  return result;
}
