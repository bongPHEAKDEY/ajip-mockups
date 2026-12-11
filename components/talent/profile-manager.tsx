"use client";
import { useState, useEffect } from "react";
import { db, auth } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

interface TalentProfile {
  summary: string;
  skills: string[];
  education: { title: string; institution: string }[];
  experiences: { role: string; company: string }[];
  languages: string[];
}

export function ProfileManager() {
  const [profile, setProfile] = useState<TalentProfile>({ 
    summary: "", 
    skills: [], 
    education: [], 
    experiences: [],
    languages: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (auth.currentUser) {
      const fetchProfile = async () => {
        const docRef = doc(db, "talentProfiles", auth.currentUser!.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProfile(docSnap.data() as TalentProfile);
        }
        setLoading(false);
      };
      fetchProfile();
    }
  }, []);

  const saveProfile = async () => {
    if (auth.currentUser) {
      await setDoc(doc(db, "talentProfiles", auth.currentUser.uid), profile);
      alert("Profile saved!");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="bg-white p-6 rounded-lg shadow space-y-6">
      <h2 className="text-xl font-bold">Edit Profile</h2>
      
      <div>
        <label className="block text-sm font-medium mb-1">Summary</label>
        <textarea 
          className="w-full p-2 border rounded" 
          value={profile.summary} 
          onChange={(e) => setProfile({...profile, summary: e.target.value})}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Skills (comma separated)</label>
        <input 
          className="w-full p-2 border rounded"
          value={profile.skills.join(", ")}
          onChange={(e) => setProfile({...profile, skills: e.target.value.split(",").map(s => s.trim())})}
        />
      </div>

      <button onClick={saveProfile} className="bg-purple-600 text-white px-4 py-2 rounded">Save Profile</button>
    </div>
  );
}
