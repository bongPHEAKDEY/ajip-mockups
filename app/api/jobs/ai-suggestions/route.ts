import { NextResponse } from "next/server";
import { Type } from "@google/genai";
import { GEMINI_MODEL, getGeminiClient, getGeminiErrorStatus } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const query = typeof body?.query === "string" ? body.query.trim() : "";

    if (query.length < 3 || query.length > 300) {
      return NextResponse.json({ keywords: [], suggestions: [] });
    }

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: `Analyze this job search query: "${query}". 
Return expanded keywords (synonyms, related skills, inferred roles) and 3-4 rich search suggestions (e.g. "Remote React roles", "Senior Frontend").`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            keywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Expanded search keywords, synonyms, and related skills.",
            },
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3-4 rich autocomplete suggestions based on intent.",
            },
          },
          required: ["keywords", "suggestions"],
        },
      },
    });

    const text = (response.text ?? "{}").trim();
    const data = JSON.parse(text);
    return NextResponse.json({
      keywords: Array.isArray(data.keywords) ? data.keywords : [],
      suggestions: Array.isArray(data.suggestions) ? data.suggestions : [],
    });
  } catch (error) {
    console.error("AI Suggestions Error:", error);
    const { status, message } = getGeminiErrorStatus(error);
    return NextResponse.json({ error: message }, { status });
  }
}
