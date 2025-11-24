import { GoogleGenAI, Type } from "@google/genai";
import { Task, TaskCategory, TaskStatus } from "../types";

// Initialize GenAI
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateOnboardingTasks = async (role: string, department: string): Promise<Task[]> => {
  const prompt = `Generate a list of 5 essential onboarding tasks for a new ${role} in the ${department} department.
  Focus on specific software setup, team introductions, and initial learning goals.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              category: { type: Type.STRING, enum: ["Before Day 1", "Week 1", "Month 1"] }
            },
            required: ["title", "description", "category"]
          }
        }
      }
    });

    const data = JSON.parse(response.text || "[]");

    return data.map((item: any, index: number) => ({
      id: `ai-gen-${Date.now()}-${index}`,
      title: item.title,
      description: item.description,
      status: TaskStatus.PENDING,
      category: item.category as TaskCategory || TaskCategory.WEEK_ONE,
      assignedTo: 'employee',
      dueDate: new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0]
    }));

  } catch (error) {
    console.error("Failed to generate tasks:", error);
    return [];
  }
};

export const chatWithHandbook = async (history: {role: string, content: string}[], message: string) => {
  const systemInstruction = `You are "BloomBot", a helpful HR assistant for a company called Bloom.
  You answer questions about the employee handbook.
  Assume standard tech company policies: Unlimited PTO, remote-first hybrid work, $1000 learning stipend, weekly happy hours.
  Be friendly, concise, and welcoming.`;

  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: { systemInstruction },
      history: history.map(h => ({ role: h.role, parts: [{ text: h.content }] }))
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Chat error:", error);
    return "I'm having trouble retrieving that policy right now.";
  }
};

export const enhanceBio = async (currentBio: string, role: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Rewrite the following bio for a professional yet friendly company profile. The person is a ${role}. 
      Make it engaging, warm, and about 2-3 sentences long.
      Current bio draft: "${currentBio}"`
    });
    return response.text.trim();
  } catch (error) {
    console.error("Bio generation error:", error);
    return currentBio;
  }
};