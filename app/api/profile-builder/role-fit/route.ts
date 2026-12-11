import { NextResponse } from "next/server";
import { Type } from "@google/genai";
import { GEMINI_MODEL, getGeminiClient, getGeminiErrorStatus } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const role = typeof body?.role === "string" ? body.role.trim() : "";
    const profileData = body?.profileData;

    if (!role || role.length > 200) {
      return NextResponse.json({ error: "Invalid target role." }, { status: 400 });
    }

    if (!profileData || typeof profileData !== "object") {
      return NextResponse.json({ error: "Profile data is required." }, { status: 400 });
    }

    const ai = getGeminiClient();

    const prompt = `
Analyze the fit for the role "${role}" based on the following profile data:
${JSON.stringify(profileData)}

Provide a JSON response with the following structure:
{
  "fitSummary": "A brief summary of how well the profile fits the role.",
  "keyStrengths": "Specific strengths the candidate has for this role.",
  "potentialGaps": "Potential gaps or areas for improvement.",
  "matchPercentage": 75,
  "missingSkills": ["Skill 1", "Skill 2"]
}`;

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            fitSummary: { type: Type.STRING },
            keyStrengths: { type: Type.STRING },
            potentialGaps: { type: Type.STRING },
            matchPercentage: { type: Type.NUMBER },
            missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: [
            "fitSummary",
            "keyStrengths",
            "potentialGaps",
            "matchPercentage",
            "missingSkills",
          ],
        },
      },
    });

    const text = (response.text ?? "{}").trim();
    const parsed = JSON.parse(text);
    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Error analyzing role fit:", error);
    const { status, message } = getGeminiErrorStatus(error);
    return NextResponse.json({ error: message }, { status });
  }
}
