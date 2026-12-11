import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, query, where, getDocs, deleteDoc, Timestamp } from "firebase/firestore";

export async function POST(req: Request) {
  try {
    const jobsCollection = collection(db, "jobs");
    
    // Calculate date 1 week ago
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const oneWeekAgoTimestamp = Timestamp.fromDate(oneWeekAgo);

    const q = query(jobsCollection, where("createdAt", "<", oneWeekAgoTimestamp));
    const snapshot = await getDocs(q);

    for (const doc of snapshot.docs) {
      await deleteDoc(doc.ref);
    }

    return NextResponse.json({ message: `Deleted ${snapshot.size} old jobs.` });
  } catch (error: any) {
    console.error("Job Cleanup Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to cleanup jobs" },
      { status: 500 }
    );
  }
}
