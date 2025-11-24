import { GoogleGenAI } from "@google/genai";
import { StoredFile } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeFileMetadata = async (file: StoredFile, userPrompt?: string): Promise<string> => {
  if (!process.env.API_KEY) return "API Key missing. Cannot analyze.";

  try {
    const modelId = 'gemini-2.5-flash';
    
    const prompt = userPrompt || `
      I have a file named "${file.name}" with size ${file.size}.
      The file type is ${file.type}.
      
      Please provide a creative, futuristic, 50-word description of what this file might contain based purely on its name and type. 
      Adopt the persona of a high-tech digital archivist from the year 2050.
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
    });

    return response.text || "Analysis complete, but no text returned.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Unable to analyze file at this time via the neural link.";
  }
};

export const suggestTags = async (fileName: string): Promise<string[]> => {
  if (!process.env.API_KEY) return ["Local", "Untagged"];

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate 3 short, modern, tech-savvy tags for a file named "${fileName}". Return ONLY the tags separated by commas, no other text.`,
    });

    const text = response.text || "";
    return text.split(',').map(s => s.trim()).slice(0, 3);
  } catch (e) {
    return ["Data", "Asset", "Archived"];
  }
}