import { GoogleGenAI } from "@google/genai";
import { MessageTone } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAppreciationMessage = async (
  name: string,
  traits: string,
  tone: MessageTone
): Promise<string> => {
  try {
    const prompt = `
      Write a short, personalized love letter or appreciation message for my boyfriend/husband named ${name}.
      
      Here are some things about him or memories we share: ${traits}.
      
      The tone should be: ${tone}.
      
      Keep it under 150 words. Make it feel special, authentic, and not generic.
      Do not include any preamble like "Here is a message". Just the message itself.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "May Allah grant you many years of happiness.";
  } catch (error) {
    console.error("Error generating message:", error);
    return "I tried to get AI to write this, but it was too stunned by your handsomeness. May Allah bless you always.";
  }
};

// Export alias in case of leftover references
export const generateMessageFromHim = generateAppreciationMessage;