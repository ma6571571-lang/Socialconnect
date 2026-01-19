
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateFeedPosts = async (count: number = 3) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate ${count} realistic social media status updates for a Facebook-like feed. 
      The updates should be diverse (e.g., travel, life achievements, funny thoughts, tech news).
      Return as a JSON array of objects.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              content: { type: Type.STRING },
              authorName: { type: Type.STRING },
              topic: { type: Type.STRING },
              likes: { type: Type.NUMBER }
            },
            required: ["content", "authorName", "topic", "likes"]
          }
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error generating posts:", error);
    return [];
  }
};

export const generateSmartComment = async (postContent: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `A user posted: "${postContent}". Write a short, friendly, realistic comment that a friend might leave on this post.`,
      config: {
        maxOutputTokens: 50
      }
    });
    return response.text.trim();
  } catch (error) {
    return "Great post! 🔥";
  }
};
