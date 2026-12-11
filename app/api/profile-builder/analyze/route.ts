import { NextResponse } from "next/server";
import { Type } from "@google/genai";
import { GEMINI_MODEL, getGeminiClient, getGeminiErrorStatus } from "@/lib/gemini";

const ALLOWED_METHODS = new Set(["upload", "linkedin", "tell"]);
const MAX_FILE_BYTES = 6 * 1024 * 1024; // 6 MB safety margin over 5 MB UI limit

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const importMethod = String(formData.get("importMethod") ?? "");

    if (!ALLOWED_METHODS.has(importMethod)) {
      return NextResponse.json({ error: "Invalid import method." }, { status: 400 });
    }

    const prompt = `Extract the full name, professional headline, professional summary, contact info (email, phone, linkedin, github), key skills (max 10), top 3 experience highlights, education history, and languages. 
Also provide detailed feedback to improve profile readiness:
- general: A helpful, conversational suggestion on what they should do next.
- technicalSkillsToAdd: 2-3 technical skills they should consider adding based on their current profile.
- softSkillsToAdd: 2-3 soft/leadership skills to highlight.
- marketBenchmark: A brief sentence comparing their profile to successful candidates in their likely field (e.g., "Top candidates in your field often showcase project management exposure.").`;

    const parts: Array<
      | { text: string }
      | { inlineData: { data: string; mimeType: string } }
    > = [];

    const config: Record<string, unknown> = {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          fullName: { type: Type.STRING },
          headline: { type: Type.STRING },
          summary: { type: Type.STRING },
          email: { type: Type.STRING },
          phone: { type: Type.STRING },
          linkedin: { type: Type.STRING },
          github: { type: Type.STRING },
          skills: { type: Type.ARRAY, items: { type: Type.STRING } },
          experienceHighlights: { type: Type.ARRAY, items: { type: Type.STRING } },
          education: { type: Type.ARRAY, items: { type: Type.STRING } },
          licensesAndCertifications: { type: Type.ARRAY, items: { type: Type.STRING } },
          projects: { type: Type.ARRAY, items: { type: Type.STRING } },
          languages: { type: Type.ARRAY, items: { type: Type.STRING } },
          feedback: {
            type: Type.OBJECT,
            properties: {
              general: { type: Type.STRING },
              technicalSkillsToAdd: { type: Type.ARRAY, items: { type: Type.STRING } },
              softSkillsToAdd: { type: Type.ARRAY, items: { type: Type.STRING } },
              marketBenchmark: { type: Type.STRING },
            },
            required: ["general", "technicalSkillsToAdd", "softSkillsToAdd", "marketBenchmark"],
          },
        },
        required: [
          "summary",
          "skills",
          "experienceHighlights",
          "education",
          "languages",
          "feedback",
        ],
      },
    };

    if (importMethod === "upload") {
      const file = formData.get("file");
      if (!(file instanceof File) || file.size === 0) {
        return NextResponse.json({ error: "Please attach a resume file." }, { status: 400 });
      }
      if (file.size > MAX_FILE_BYTES) {
        return NextResponse.json(
          { error: "Uploaded file exceeds maximum allowed size (5 MB)." },
          { status: 400 }
        );
      }

      const buffer = Buffer.from(await file.arrayBuffer());
      const mimeType = file.type || "application/pdf";
      parts.push({
        inlineData: {
          data: buffer.toString("base64"),
          mimeType,
        },
      });
      parts.push({ text: prompt });
    } else if (importMethod === "linkedin") {
      const inputUrl = String(formData.get("inputUrl") ?? "").trim();
      if (!inputUrl || inputUrl.length > 500) {
        return NextResponse.json({ error: "Please provide a valid LinkedIn URL." }, { status: 400 });
      }

      const slug = inputUrl.replace(/\/+$/, "").split("/").pop() || "";
      parts.push({
        text: `You are a profile extraction assistant. The user provided this LinkedIn URL: "${inputUrl}".
        
CRITICAL INSTRUCTIONS:
1. First, try to use the 'urlContext' tool to read the URL directly.
2. Since LinkedIn often blocks automated access, you MUST ALSO use the 'googleSearch' tool to search for the person's name and details.
3. Search queries to try:
   - "${inputUrl}"
   - "site:linkedin.com/in/ ${slug}"
4. Read the search result snippets carefully. They contain the user's name, headline, current position, and sometimes location or summary.
5. Extract all available professional information strictly for this person. Include headline, summary, skills, experience, education, Licenses & certifications, Projects, Languages, and contact details.
6. DO NOT say "I cannot access the profile" or "I need more information". You must return a JSON object with whatever partial data you found from the search snippets. If you only found the name and headline, return that and leave the rest empty.

${prompt}`,
      });

      if (inputUrl.startsWith("http") || inputUrl.includes("linkedin.com")) {
        config.tools = [{ googleSearch: {} }, { urlContext: {} }];
        config.toolConfig = { includeServerSideToolInvocations: true };
      }
    } else if (importMethod === "tell") {
      const tellAiText = String(formData.get("tellAiText") ?? "").trim();
      if (!tellAiText || tellAiText.length > 5000) {
        return NextResponse.json(
          { error: "Please enter a description of your background (1-5000 characters)." },
          { status: 400 }
        );
      }
      parts.push({ text: `Analyze this user description: "${tellAiText}". ${prompt}` });
    }

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: { parts },
      config,
    });

    let responseText = response.text || "{}";
    responseText = responseText.replace(/```json/gi, "").replace(/```/g, "").trim();
    const raw = JSON.parse(responseText) as Record<string, unknown>;
    const rawFeedback = (raw.feedback as Record<string, unknown> | undefined) ?? {};

    const normalized = {
      fullName: typeof raw.fullName === "string" ? raw.fullName : "",
      headline: typeof raw.headline === "string" ? raw.headline : "",
      summary: typeof raw.summary === "string" ? raw.summary : "",
      email: typeof raw.email === "string" ? raw.email : "",
      phone: typeof raw.phone === "string" ? raw.phone : "",
      linkedin: typeof raw.linkedin === "string" ? raw.linkedin : "",
      github: typeof raw.github === "string" ? raw.github : "",
      skills: Array.isArray(raw.skills) ? raw.skills.map(String) : [],
      experienceHighlights: Array.isArray(raw.experienceHighlights)
        ? raw.experienceHighlights.map(String)
        : [],
      education: Array.isArray(raw.education) ? raw.education.map(String) : [],
      licensesAndCertifications: Array.isArray(raw.licensesAndCertifications)
        ? raw.licensesAndCertifications.map(String)
        : [],
      projects: Array.isArray(raw.projects) ? raw.projects.map(String) : [],
      languages: Array.isArray(raw.languages) ? raw.languages.map(String) : [],
      feedback: {
        general: typeof rawFeedback.general === "string" ? rawFeedback.general : "",
        technicalSkillsToAdd: Array.isArray(rawFeedback.technicalSkillsToAdd)
          ? rawFeedback.technicalSkillsToAdd.map(String)
          : [],
        softSkillsToAdd: Array.isArray(rawFeedback.softSkillsToAdd)
          ? rawFeedback.softSkillsToAdd.map(String)
          : [],
        marketBenchmark:
          typeof rawFeedback.marketBenchmark === "string" ? rawFeedback.marketBenchmark : "",
      },
    };

    return NextResponse.json(normalized);
  } catch (error) {
    console.error("Profile Builder Analyze Error:", error);
    const { status, message } = getGeminiErrorStatus(error);
    return NextResponse.json({ error: message }, { status });
  }
}
