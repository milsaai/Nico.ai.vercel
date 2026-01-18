
import { GoogleGenAI, Modality } from "@google/genai";

// Create AI instance using the environment variable
const getAI = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY is missing in environment variables");
  }
  return new GoogleGenAI({ apiKey: apiKey || '' });
};

export const geminiService = {
  // 1. Text Generation
  generateText: async (prompt: string, systemInstruction: string = ""): Promise<string> => {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { systemInstruction }
    });
    return response.text || "No response generated.";
  },

  // 2. Complex Reasoning
  generateWithThinking: async (prompt: string): Promise<string> => {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: { thinkingConfig: { thinkingBudget: 32768 } }
    });
    return response.text || "Thinking complete, but no output.";
  },

  // 3. Image Generation
  generateImage: async (prompt: string, aspectRatio: string = "1:1"): Promise<string> => {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: prompt }] },
      config: { imageConfig: { aspectRatio: aspectRatio as any } }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
    }
    throw new Error("No image data in response");
  },

  // 4. Video Generation (Veo)
  generateVideo: async (prompt: string, aspectRatio: string = "16:9"): Promise<string> => {
    const ai = getAI();
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      config: { numberOfVideos: 1, resolution: '720p', aspectRatio: aspectRatio as any }
    });

    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 10000));
      operation = await ai.operations.getVideosOperation({ operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  },

  // 5. Vision Analysis
  analyzeImage: async (prompt: string, base64Data: string, mimeType: string): Promise<string> => {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [{ inlineData: { data: base64Data, mimeType } }, { text: prompt }]
      }
    });
    return response.text || "Analysis failed.";
  },

  // 6. Code Generation
  generateCode: async (prompt: string): Promise<string> => {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: { systemInstruction: "You are a world-class frontend engineer. Return ONLY code block." }
    });
    return response.text || "// Error generating code";
  },

  // 7. Text To Speech
  textToSpeech: async (text: string): Promise<string> => {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } }
      }
    });
    return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data || "";
  }
};
