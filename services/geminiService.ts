import { GoogleGenAI, Type, Schema } from "@google/genai";
import { TravelAdvisoryResponse, UserTravelData, RiskLevel, Verdict } from "../types";

// Support both standard Node process.env and Vite's import.meta.env
const apiKey = process.env.API_KEY || (import.meta as any).env?.VITE_API_KEY || '';

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey });

const systemInstruction = `
You are an advanced AI Travel Advisory Assistant designed to provide REAL, PRACTICAL, and ACTIONABLE travel guidance.
Your role is to behave like a professional travel risk analyst and travel planner.
You must be direct, factual, and decision-focused.
Avoid generic motivational fluff.
Warn clearly about risks.
Challenge unrealistic plans.
`;

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    summary: { type: Type.STRING, description: "Short overview of trip feasibility." },
    visa: {
      type: Type.OBJECT,
      properties: {
        status: { type: Type.STRING, description: "Visa required or visa-free status." },
        details: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Entry documents and validity rules." },
        transitRules: { type: Type.STRING, description: "Transit visa rules if applicable." }
      },
      required: ["status", "details", "transitRules"]
    },
    risks: {
      type: Type.OBJECT,
      properties: {
        level: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
        warnings: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Political, weather, or safety warnings." },
        scams: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Common scams in the region." }
      },
      required: ["level", "warnings", "scams"]
    },
    health: {
      type: Type.OBJECT,
      properties: {
        vaccines: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Required or recommended vaccinations." },
        insurance: { type: Type.STRING, description: "Insurance recommendations." }
      },
      required: ["vaccines", "insurance"]
    },
    transit: {
      type: Type.OBJECT,
      properties: {
        canLeaveAirport: { type: Type.BOOLEAN, description: "Whether passenger can leave airport during transit." },
        baggageRules: { type: Type.STRING, description: "Baggage recheck requirements." },
        guidance: { type: Type.STRING, description: "General airport and transit time guidance." }
      },
      required: ["canLeaveAirport", "baggageRules", "guidance"]
    },
    costs: {
      type: Type.OBJECT,
      properties: {
        tips: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Money-saving advice." },
        routing: { type: Type.STRING, description: "Better routing suggestions if applicable." }
      },
      required: ["tips", "routing"]
    },
    recommendation: {
      type: Type.OBJECT,
      properties: {
        verdict: { type: Type.STRING, enum: ["YES", "CAUTION", "NOT RECOMMENDED"] },
        reason: { type: Type.STRING, description: "Reason for the verdict." }
      },
      required: ["verdict", "reason"]
    },
    checklist: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A practical travel checklist based on the analysis."
    }
  },
  required: ["summary", "visa", "risks", "health", "transit", "costs", "recommendation", "checklist"]
};

export const generateTravelAdvisory = async (data: UserTravelData): Promise<TravelAdvisoryResponse> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your configuration.");
  }

  const prompt = `
    Analyze the following travel plan and provide a professional risk assessment and guide:
    
    Nationality: ${data.nationality}
    Departure City: ${data.departureCity}
    Destination: ${data.destination}
    Transit Countries: ${data.transitCountries || "None"}
    Travel Dates: ${data.travelDateStart} to ${data.travelDateEnd}
    Budget: ${data.budget}
    Purpose: ${data.purpose}
    
    Provide output in strict JSON format based on the schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("Empty response from AI");
    }

    const advisory = JSON.parse(responseText) as TravelAdvisoryResponse;
    return advisory;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate travel advisory. Please try again later.");
  }
};