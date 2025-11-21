import { GoogleGenAI, Type, Schema } from "@google/genai";
import { DesignMetadata } from "../types";

const SYSTEM_INSTRUCTION = `
You are an expert Print-on-Demand (POD) SEO specialist, specifically for TeePublic.
Your goal is to analyze the provided artwork/design and generate high-converting metadata.
Follow these rules:
1.  **Title**: Create a catchy, descriptive title (max 50 chars).
2.  **Description**: Write a compelling description that sells the design (1-2 sentences).
3.  **Main Tag**: Identify the single most relevant search term.
4.  **Supporting Tags**: Generate 12-15 highly relevant, high-traffic niche keywords. Do not use generic terms like "t-shirt" or "sticker". Focus on the subject matter, style, and niche.
`;

const RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    description: { type: Type.STRING },
    mainTag: { type: Type.STRING },
    supportingTags: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
  },
  required: ["title", "description", "mainTag", "supportingTags"],
};

export const generateMetadataFromImage = async (
  base64Image: string,
  mimeType: string
): Promise<DesignMetadata> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
      },
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Image,
            },
          },
          {
            text: "Analyze this design and generate TeePublic metadata.",
          },
        ],
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini.");
    }

    const json = JSON.parse(text);
    return json as DesignMetadata;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
