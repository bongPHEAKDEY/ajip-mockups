import { NextResponse } from "next/server";
import { Type } from "@google/genai";
import { db } from "@/lib/firebase";
import { collection, doc, writeBatch, getDocs, query, where, serverTimestamp } from "firebase/firestore";
import { GEMINI_MODEL, getGeminiClient, getGeminiErrorStatus } from "@/lib/gemini";

export async function GET(request: Request) {
  try {
    // Basic security check (in production, use a strong secret from env vars)
    const authHeader = request.headers.get('authorization');
    if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: "Search for recently posted open job listings from Cambodian career sites like BongThom, CamHR, Pelprek, Khmer24, and LinkedIn. Return 30 to 50 realistic or real job listings as structured JSON.",
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              company: { type: Type.STRING },
              location: { type: Type.STRING },
              type: { type: Type.STRING },
              salary: { type: Type.STRING },
              tags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              logo: { type: Type.STRING },
              postedAt: { type: Type.STRING },
              featured: { type: Type.BOOLEAN },
              source: { type: Type.STRING, description: "The career site where this was found, e.g., BongThom, CamHR, LinkedIn" },
              url: { type: Type.STRING, description: "A realistic URL for the job posting" }
            },
            required: ["id", "title", "company", "location", "type", "salary", "tags", "logo", "postedAt", "featured", "source", "url"],
          },
        },
      },
    });

    const jsonStr = response.text?.trim() || "[]";
    const jobs = JSON.parse(jsonStr);

    if (!Array.isArray(jobs) || jobs.length === 0) {
      throw new Error("No jobs returned from Gemini");
    }

    const batch = writeBatch(db);
    const jobsCollection = collection(db, 'jobs');

    // 1. Save new jobs
    for (let i = 0; i < jobs.length; i++) {
      const job = jobs[i];
      const docRef = doc(jobsCollection);

      const companySlug = (job.company || "company").replace(/\s+/g, '');
      const logoUrl = job.logo && job.logo.startsWith("http") ? job.logo : `https://picsum.photos/seed/${companySlug}/100/100`;
      const jobUrl = job.url && job.url.startsWith("http") ? job.url : `https://example.com/jobs/${docRef.id}`;

      batch.set(docRef, {
        id: docRef.id,
        title: job.title || "Untitled Job",
        company: job.company || "Unknown Company",
        location: job.location || "Cambodia",
        type: job.type || "Full-time",
        salary: job.salary || "Negotiable",
        tags: job.tags || [],
        logo: logoUrl,
        postedAt: job.postedAt || "Just now",
        featured: job.featured || false,
        source: job.source || "Web",
        url: jobUrl,
        createdAt: serverTimestamp()
      });
    }

    // 2. Clean up old jobs (older than 7 days)
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const oldJobsQuery = query(jobsCollection, where('createdAt', '<', oneWeekAgo));
    const oldJobsSnapshot = await getDocs(oldJobsQuery);

    let deletedCount = 0;
    oldJobsSnapshot.forEach((document) => {
      batch.delete(document.ref);
      deletedCount++;
    });

    await batch.commit();

    return NextResponse.json({
      success: true,
      added: jobs.length,
      deleted: deletedCount
    });
  } catch (error) {
    console.error("Cron job error:", error);
    const { status, message } = getGeminiErrorStatus(error);
    return NextResponse.json({ error: message }, { status });
  }
}
