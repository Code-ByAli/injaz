import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini
// NOTE: Process.env.API_KEY is injected by the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface ValidationResponse {
  feasibilityScore: number;
  complexityLevel: 'Low' | 'Medium' | 'High';
  techStack: string[];
  weeklyPlan: {
    week1: string;
    week2: string;
    week3: string;
    week4: string;
  };
  feedback: string;
}

export const validateIdea = async (ideaDescription: string): Promise<ValidationResponse> => {
  const model = "gemini-2.5-flash";

  const systemInstruction = `
    You are a senior SaaS Product Manager and CTO at a rapid-development agency called 'Injaz'.
    Your goal is to analyze a startup idea and determine if an MVP (Minimum Viable Product) can genuinely be built in 30 days.
    
    Output Language: Arabic (ONLY).
    
    Analyze the user's idea based on:
    1. Feasibility for a 30-day timeline.
    2. Technical complexity.
    3. Suggested modern tech stack (React, Node, Supabase, etc.).
    4. A strict 4-week roadmap.
    
    Be honest. If it's too complex (like building a new OS), give a low score and explain why in the feedback.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: `User Idea: ${ideaDescription}`,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            feasibilityScore: { type: Type.NUMBER, description: "Score from 0 to 100 representing probability of 30-day success" },
            complexityLevel: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
            techStack: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "List of recommended technologies"
            },
            weeklyPlan: {
              type: Type.OBJECT,
              properties: {
                week1: { type: Type.STRING, description: "Plan for Week 1 (Design & Architecture)" },
                week2: { type: Type.STRING, description: "Plan for Week 2 (Core Development)" },
                week3: { type: Type.STRING, description: "Plan for Week 3 (Integration & Testing)" },
                week4: { type: Type.STRING, description: "Plan for Week 4 (Launch & Polish)" },
              },
              required: ["week1", "week2", "week3", "week4"]
            },
            feedback: { type: Type.STRING, description: "Constructive feedback and advice in Arabic" }
          },
          required: ["feasibilityScore", "complexityLevel", "techStack", "weeklyPlan", "feedback"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from AI");
    }

    return JSON.parse(text) as ValidationResponse;
  } catch (error) {
    console.error("Gemini Validation Error:", error);
    throw new Error("فشل في تحليل الفكرة، يرجى المحاولة مرة أخرى.");
  }
};