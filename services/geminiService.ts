import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult, RawGroupData, GroupStat, AnovaRow } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Schema for generating raw data
const dataGenSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    groups: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
            name: { type: Type.STRING },
            values: { type: Type.ARRAY, items: { type: Type.NUMBER } }
        },
        required: ["name", "values"]
      }
    }
  },
  required: ["groups"]
};

// Schema for interpretation
const interpretationSchema: Schema = {
    type: Type.OBJECT,
    properties: {
        interpretation: { type: Type.STRING },
        recommendations: { type: Type.ARRAY, items: { type: Type.STRING } }
    },
    required: ["interpretation", "recommendations"]
};

export const generateSyntheticData = async (): Promise<RawGroupData[]> => {
  const prompt = `
    Generate a simple synthetic dataset for a One-Way ANOVA study on "Password Strength" (Score 0-100).
    Groups: Students, Professionals, Retirees.
    Generate 10-15 raw integer scores per group.
    
    Trends to simulate:
    - Students: Moderate mean (60), high variance.
    - Professionals: High mean (85), low variance (good security habits).
    - Retirees: Lower mean (40), higher variance.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: dataGenSchema,
      temperature: 0.7,
    },
  });

  const parsed = JSON.parse(response.text || "{}");
  // Add IDs for React keys
  return parsed.groups.map((g: any, i: number) => ({
    id: `g-${i}-${Date.now()}`,
    name: g.name,
    values: g.values
  }));
};

export const fetchInterpretation = async (stats: GroupStat[], anova: AnovaRow[]): Promise<{interpretation: string, recommendations: string[]}> => {
    const statsSummary = stats.map(s => `${s.group}: Mean=${s.mean.toFixed(2)}`).join(", ");
    const fStat = anova[0].fStat?.toFixed(2);
    const pVal = anova[0].pValue?.toFixed(4);

    const prompt = `
        Interpret these ANOVA results for Password Strength:
        Stats: ${statsSummary}.
        Result: F=${fStat}, p=${pVal}.
        
        Briefly explain if the groups are different in simple terms.
        Give 3 short, actionable security tips for the lowest scoring group.
    `;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: interpretationSchema,
        }
    });

    return JSON.parse(response.text || "{}");
};