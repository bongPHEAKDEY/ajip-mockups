import { NextResponse } from "next/server";
import { GEMINI_MODEL, getGeminiClient, getGeminiErrorStatus } from "@/lib/gemini";

export async function POST() {
  try {
    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: "Hello",
    });

    return NextResponse.json({
      ok: true,
      text: response.text ?? "",
    });
  } catch (error) {
    console.error("Server Gemini test error:", error);
    const { status, message } = getGeminiErrorStatus(error);
    return NextResponse.json({ error: message }, { status });
  }
}
