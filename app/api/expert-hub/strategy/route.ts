import { NextResponse } from "next/server";
import { Type } from "@google/genai";
import { GEMINI_MODEL, getGeminiClient, getGeminiErrorStatus } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const bottleneck = typeof body?.bottleneck === "string" ? body.bottleneck.trim() : "";

    if (!bottleneck || bottleneck.length > 2000) {
      return NextResponse.json(
        { error: "Please provide a business challenge (1-2000 characters)." },
        { status: 400 }
      );
    }

    const ai = getGeminiClient();

    const prompt = `Analyze this business bottleneck: "${bottleneck}". Create a 3-month strategy to fix it.
      
Return a JSON object with this schema:
{
  "phases": [
    {
      "month": "Month 1",
      "title": "Short, punchy title (e.g., Diagnostic & Quick Wins)",
      "description": "One sentence description of the key action.",
      "expertRole": "The ideal fractional role (e.g., Fractional CFO)",
      "color": "purple" (for month 1), "blue" (for month 2), "slate" (for month 3)
    }
  ],
  "summary": "A one-sentence summary of the transformation."
}`;

    const result = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        systemInstruction:
          "You are a world-class Fractional C-Suite Strategist. Your goal is to take a user's business bottleneck and turn it into a 3-month 'Problem-to-Profit' roadmap. Be concise, actionable, and high-impact. Suggest specific fractional roles.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            phases: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  month: { type: Type.STRING },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  expertRole: { type: Type.STRING },
                  color: { type: Type.STRING, enum: ["purple", "blue", "slate"] },
                },
                required: ["month", "title", "description", "expertRole", "color"],
              },
            },
            summary: { type: Type.STRING },
          },
          required: ["phases", "summary"],
        },
      },
    });

    const responseText = (result.text ?? "").trim();
    if (!responseText) {
      return NextResponse.json(
        { error: "No strategy was returned by the model." },
        { status: 502 }
      );
    }

    const data = JSON.parse(responseText);
    return NextResponse.json(data);
  } catch (error) {
    console.error("AI Strategy Error:", error);
    const { status, message } = getGeminiErrorStatus(error);
    return NextResponse.json({ error: message }, { status });
  }
}
