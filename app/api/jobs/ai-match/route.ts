import { NextResponse } from "next/server";
import { Type } from "@google/genai";
import { GEMINI_MODEL, getGeminiClient, getGeminiErrorStatus } from "@/lib/gemini";

interface JobSummaryInput {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  tags: string[];
  salary: string;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const query = typeof body?.query === "string" ? body.query.slice(0, 500) : "";
    const location = typeof body?.location === "string" ? body.location.slice(0, 120) : "";
    const jobType = typeof body?.jobType === "string" ? body.jobType.slice(0, 120) : "";
    const jobFunction = typeof body?.jobFunction === "string" ? body.jobFunction.slice(0, 120) : "";
    const industry = typeof body?.industry === "string" ? body.industry.slice(0, 120) : "";
    const salary = typeof body?.salary === "string" ? body.salary.slice(0, 120) : "";
    const requiredSkills =
      typeof body?.requiredSkills === "string" ? body.requiredSkills.slice(0, 200) : "";

    const rawJobs = Array.isArray(body?.jobs) ? body.jobs : [];
    const jobsData: JobSummaryInput[] = rawJobs.slice(0, 100).map((j: Record<string, unknown>) => ({
      id: String(j?.id ?? ""),
      title: String(j?.title ?? ""),
      company: String(j?.company ?? ""),
      location: String(j?.location ?? ""),
      type: String(j?.type ?? ""),
      tags: Array.isArray(j?.tags) ? j.tags.map(String) : [],
      salary: String(j?.salary ?? ""),
    }));

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: `You are an expert technical recruiter matching jobs to a user's search intent.
User Query: "${query}"
User Location Filter: "${location}"
User Job Type Filter: "${jobType}"
User Job Function Filter: "${jobFunction}"
User Industry Filter: "${industry}"
User Salary Filter: "${salary}"
User Required Skills Filter: "${requiredSkills}"

Available Jobs:
${JSON.stringify(jobsData)}

Evaluate each job against the user's intent. Return a list of matched jobs with a fit score (0-100) and a sophisticated, comprehensive justification (2-3 sentences). 
The reasoning MUST specifically highlight the match between the user's search and the job's requirements, explicitly mentioning matching skills, experience levels, years, or other relevant criteria based on the job title, tags, and industry standards. Make it sound like a personalized, insightful recruiter note. Only include jobs that are a reasonable match (score > 40).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING, description: "The ID of the job" },
              fitScore: { type: Type.NUMBER, description: "Fit score from 0 to 100" },
              aiReasoning: {
                type: Type.STRING,
                description:
                  "Sophisticated justification highlighting specific matching skills, experience, and requirements.",
              },
            },
            required: ["id", "fitScore", "aiReasoning"],
          },
        },
      },
    });

    const text = (response.text ?? "[]").trim();
    const matches = JSON.parse(text);
    return NextResponse.json({
      matches: Array.isArray(matches) ? matches : [],
    });
  } catch (error) {
    console.error("AI Job Match Error:", error);
    const { status, message } = getGeminiErrorStatus(error);
    return NextResponse.json({ error: message }, { status });
  }
}
