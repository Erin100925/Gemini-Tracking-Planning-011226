import { GoogleGenAI, Type } from "@google/genai";
import { ProjectPlan } from "../types";

const SYSTEM_PROMPT = `
You are an expert Project Manager and System Architect. Your goal is to parse unstructured project descriptions into a structured JSON project plan.
You assign agents to tasks based on implied skills.
You estimate risks and create a logical timeline.
Return ONLY valid JSON matching the schema provided.
`;

export const generateProjectPlan = async (
  apiKey: string,
  input: string
): Promise<ProjectPlan> => {
  const ai = new GoogleGenAI({ apiKey });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze this project description and generate a full plan:\n\n${input}`,
    config: {
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          meta: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
              domain: { type: Type.STRING }
            }
          },
          workItems: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                sourceItem: { type: Type.STRING },
                description: { type: Type.STRING },
                deliverable: { type: Type.STRING },
                assignedAgentId: { type: Type.STRING },
                complexity: { type: Type.STRING, enum: ["Low", "Medium", "High"] }
              }
            }
          },
          timeline: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                phaseName: { type: Type.STRING },
                startMonth: { type: Type.NUMBER },
                durationMonths: { type: Type.NUMBER },
                tasks: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            }
          },
          risks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                description: { type: Type.STRING },
                impact: { type: Type.NUMBER },
                probability: { type: Type.NUMBER },
                mitigationStrategy: { type: Type.STRING }
              }
            }
          },
          dependencies: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                source: { type: Type.STRING },
                target: { type: Type.STRING },
                type: { type: Type.STRING }
              }
            }
          },
          agentAllocations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                agentId: { type: Type.STRING },
                taskCategory: { type: Type.STRING },
                skillRequired: { type: Type.STRING },
                rationale: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from Gemini");
  return JSON.parse(text) as ProjectPlan;
};
