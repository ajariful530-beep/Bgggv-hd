
import { GoogleGenAI } from "@google/genai";

export async function editImageWithGemini(
  base64Image: string,
  prompt: string,
  mimeType: string = 'image/png'
): Promise<string> {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found. Please ensure it is set in the environment.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image.split(',')[1] || base64Image, // Strip data URL prefix if present
              mimeType: mimeType,
            },
          },
          {
            text: `Apply the following color grading or edit to the image: ${prompt}. Return only the modified image.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${mimeType};base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image was returned from the model.");
  } catch (error) {
    console.error("Gemini Image Edit Error:", error);
    throw error;
  }
}
