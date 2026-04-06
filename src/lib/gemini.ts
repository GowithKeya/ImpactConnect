import { GoogleGenAI, Type } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function extractDataFromImage(base64Image: string, mimeType: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-pro-preview',
      contents: [
        {
          inlineData: {
            data: base64Image,
            mimeType: mimeType,
          },
        },
        "Extract the community need details from this document. Return a JSON object with the following fields: title (short summary), description (detailed), location, category (must be one of: Food, Health, Education, Shelter, Other), urgency (must be one of: Low, Medium, High, Critical), and requiredVolunteers (number, estimate if not specified)."
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            location: { type: Type.STRING },
            category: { type: Type.STRING, enum: ["Food", "Health", "Education", "Shelter", "Other"] },
            urgency: { type: Type.STRING, enum: ["Low", "Medium", "High", "Critical"] },
            requiredVolunteers: { type: Type.NUMBER }
          },
          required: ["title", "description", "location", "category", "urgency", "requiredVolunteers"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    return null;
  } catch (error) {
    console.error("Error extracting data with Gemini:", error);
    throw error;
  }
}
