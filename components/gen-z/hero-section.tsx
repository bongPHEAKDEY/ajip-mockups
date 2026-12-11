"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { auth, db } from "@/lib/firebase";
import {
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  User,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import {
  Sparkles,
  Zap,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowUpRight,
  ShieldCheck,
  ChevronRight,
  RotateCcw,
  Lock,
  LogIn,
  UserCheck,
  Award,
  Send,
} from "lucide-react";

export type UniversityId = "rupp" | "itc" | "cadt" | "puc" | "num";
export type TrackId = "design" | "coding" | "fnb" | "creator" | "data";
export type WorkTypeFilter = "all" | "internship" | "parttime" | "walkable";
export type DistrictFilter = "all" | "toulkork" | "bkk1" | "chroy" | "monivong";

export interface GenZSandboxState {
  uni: UniversityId;
  track: TrackId;
  workType: WorkTypeFilter;
  district: DistrictFilter;
}

interface UniversityOption {
  id: UniversityId;
  shortName: string;
  fullName: string;
  defaultDistrict: string;
  studentCount: string;
}

interface Opportunity {
  id: string;
  role: string;
  company: string;
  companyInitials: string;
  companyAccent: string;
  stipend: string;
  workTypeLabel: "Paid Internship" | "Part-Time" | "Walkable Gig";
  workTypeCategory: WorkTypeFilter;
  districtId: DistrictFilter;
  districtLabel: string;
  commuteNote: Record<UniversityId, string>;
  scheduleNote: string;
  matchScore: number;
  skills: string[];
}

interface TrackProfile {
  id: TrackId;
  label: string;
  passportHeadline: string;
  targetRoleSample: string;
  targetCompanySample: string;
  baseMatch: number;
  coreSkills: string[];
  missingSkill: {
    name: string;
    quizLabel: string;
    boost: number;
    question: string;
    options: string[];
    correctIndex: number;
  };
  opportunities: Opportunity[];
}

export const UNIVERSITIES: UniversityOption[] = [
  {
    id: "rupp",
    shortName: "RUPP",
    fullName: "Royal University of Phnom Penh",
    defaultDistrict: "Toul Kork",
    studentCount: "412 RUPP students matched this week",
  },
  {
    id: "itc",
    shortName: "ITC",
    fullName: "Institute of Technology of Cambodia",
    defaultDistrict: "Russian Blvd / Toul Kork",
    studentCount: "328 ITC students matched this week",
  },
  {
    id: "cadt",
    shortName: "CADT",
    fullName: "Cambodia Academy of Digital Technology",
    defaultDistrict: "Chroy Changvar",
    studentCount: "265 CADT students matched this week",
  },
  {
    id: "puc",
    shortName: "PUC",
    fullName: "Pannasastra University of Cambodia",
    defaultDistrict: "BKK1",
    studentCount: "290 PUC students matched this week",
  },
  {
    id: "num",
    shortName: "NUM",
    fullName: "National University of Management",
    defaultDistrict: "Daun Penh / Monivong",
    studentCount: "219 NUM students matched this week",
  },
];

export const WORK_TYPES: { id: WorkTypeFilter; label: string }[] = [
  { id: "all", label: "Part-Time / Paid Internships" },
  { id: "internship", label: "Paid Internships Only" },
  { id: "parttime", label: "Part-Time (After 4 PM)" },
  { id: "walkable", label: "Walkable Weekend Gigs" },
];

export const DISTRICTS: { id: DistrictFilter; label: string }[] = [
  { id: "all", label: "Toul Kork / BKK1" },
  { id: "toulkork", label: "Toul Kork & Russian Blvd" },
  { id: "bkk1", label: "BKK1 & Tonle Bassac" },
  { id: "chroy", label: "Chroy Changvar" },
  { id: "monivong", label: "Monivong & Daun Penh" },
];

export const TRACK_DATA: Record<TrackId, TrackProfile> = {
  design: {
    id: "design",
    label: "UI/UX & Design",
    passportHeadline: "Product & Visual Design Passport",
    targetRoleSample: "Junior Product Designer",
    targetCompanySample: "Smart Axiata",
    baseMatch: 94,
    coreSkills: ["Figma", "Design Systems", "Prototyping", "Wireframing"],
    missingSkill: {
      name: "Figma Auto-Layout",
      quizLabel: "Take the 15-sec Figma Auto-Layout check to hit 99% match",
      boost: 5,
      question: "In Figma Auto-Layout, which setting makes a button expand dynamically with text?",
      options: ["Fixed Width", "Hug Contents", "Absolute Position"],
      correctIndex: 1,
    },
    opportunities: [
      {
        id: "des-1",
        role: "Junior Product Designer",
        company: "Smart Axiata",
        companyInitials: "SM",
        companyAccent: "from-emerald-500 to-teal-700",
        stipend: "$280/mo",
        workTypeLabel: "Paid Internship",
        workTypeCategory: "internship",
        districtId: "bkk1",
        districtLabel: "BKK1",
        commuteNote: {
          rupp: "Flexible around RUPP classes",
          itc: "Flexible around ITC classes",
          cadt: "Hybrid • 2 days in BKK1",
          puc: "4 mins walk from PUC",
          num: "8 mins ride from NUM",
        },
        scheduleNote: "20 hrs/wk • Flexible shifts",
        matchScore: 96,
        skills: ["Figma", "Mobile UI", "Design Systems"],
      },
      {
        id: "des-2",
        role: "UI/UX Digital Banking Intern",
        company: "ABA Bank Digital Lab",
        companyInitials: "ABA",
        companyAccent: "from-sky-500 to-blue-700",
        stipend: "$320/mo",
        workTypeLabel: "Paid Internship",
        workTypeCategory: "internship",
        districtId: "monivong",
        districtLabel: "Monivong / BKK1",
        commuteNote: {
          rupp: "12 mins from RUPP",
          itc: "10 mins from ITC",
          cadt: "18 mins from CADT",
          puc: "5 mins walk from PUC",
          num: "6 mins from NUM",
        },
        scheduleNote: "After 1 PM or After 4 PM",
        matchScore: 94,
        skills: ["Prototyping", "User Testing", "Figma"],
      },
      {
        id: "des-3",
        role: "Visual & Cafe Brand Designer",
        company: "Brown Coffee Roastery",
        companyInitials: "BC",
        companyAccent: "from-amber-600 to-yellow-800",
        stipend: "$220/mo",
        workTypeLabel: "Part-Time",
        workTypeCategory: "parttime",
        districtId: "toulkork",
        districtLabel: "Toul Kork",
        commuteNote: {
          rupp: "5 mins walk from RUPP",
          itc: "6 mins walk from ITC",
          cadt: "14 mins from CADT",
          puc: "15 mins from PUC",
          num: "10 mins from NUM",
        },
        scheduleNote: "After 4 PM & Weekends",
        matchScore: 91,
        skills: ["Social Graphics", "Packaging", "Canva / Figma"],
      },
    ],
  },
  coding: {
    id: "coding",
    label: "Software & Coding",
    passportHeadline: "Full-Stack & Mobile Engineering Passport",
    targetRoleSample: "Frontend React Intern",
    targetCompanySample: "Smart Axiata",
    baseMatch: 95,
    coreSkills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    missingSkill: {
      name: "REST & Webhook Security",
      quizLabel: "Take the 15-sec API Security check to hit 99% match",
      boost: 4,
      question: "Which HTTP status code indicates a client has sent too many requests (rate-limited)?",
      options: ["401 Unauthorized", "429 Too Many Requests", "502 Bad Gateway"],
      correctIndex: 1,
    },
    opportunities: [
      {
        id: "cod-1",
        role: "Frontend React Intern",
        company: "Smart Axiata Tech Hub",
        companyInitials: "SM",
        companyAccent: "from-emerald-500 to-green-700",
        stipend: "$350/mo",
        workTypeLabel: "Paid Internship",
        workTypeCategory: "internship",
        districtId: "toulkork",
        districtLabel: "Toul Kork",
        commuteNote: {
          rupp: "6 mins walk from RUPP",
          itc: "5 mins walk from ITC",
          cadt: "15 mins from CADT",
          puc: "14 mins from PUC",
          num: "10 mins from NUM",
        },
        scheduleNote: "Flexible around university lectures",
        matchScore: 98,
        skills: ["React", "TypeScript", "Next.js"],
      },
      {
        id: "cod-2",
        role: "Mini-App & Telegram Bot Dev",
        company: "Wing Bank FinTech",
        companyInitials: "WG",
        companyAccent: "from-lime-500 to-emerald-700",
        stipend: "$330/mo",
        workTypeLabel: "Part-Time",
        workTypeCategory: "parttime",
        districtId: "monivong",
        districtLabel: "Preah Monivong",
        commuteNote: {
          rupp: "11 mins from RUPP",
          itc: "9 mins from ITC",
          cadt: "18 mins from CADT",
          puc: "7 mins from PUC",
          num: "5 mins walk from NUM",
        },
        scheduleNote: "Hybrid • After 4 PM shifts",
        matchScore: 94,
        skills: ["Node.js", "Telegram API", "KHQR"],
      },
      {
        id: "cod-3",
        role: "Weekend Coding & Robotics Mentor",
        company: "CADT Innovation Lab",
        companyInitials: "CA",
        companyAccent: "from-indigo-500 to-purple-700",
        stipend: "$210/mo",
        workTypeLabel: "Walkable Gig",
        workTypeCategory: "walkable",
        districtId: "chroy",
        districtLabel: "Chroy Changvar",
        commuteNote: {
          rupp: "15 mins from RUPP",
          itc: "14 mins from ITC",
          cadt: "On Campus at CADT",
          puc: "16 mins from PUC",
          num: "10 mins from NUM",
        },
        scheduleNote: "Sat–Sun Only",
        matchScore: 92,
        skills: ["Python", "JavaScript", "Mentoring"],
      },
    ],
  },
  fnb: {
    id: "fnb",
    label: "Barista & F&B",
    passportHeadline: "Specialty Hospitality & Retail Passport",
    targetRoleSample: "Specialty Barista",
    targetCompanySample: "Brown Coffee",
    baseMatch: 93,
    coreSkills: ["Espresso Calibration", "KHQR POS", "Latte Art", "Bilingual EN/KH"],
    missingSkill: {
      name: "Specialty V60 Extraction",
      quizLabel: "Take the 15-sec Specialty Coffee check to hit 99% match",
      boost: 6,
      question: "What is the standard specialty pour-over coffee-to-water ratio?",
      options: ["1 : 15 (60g per liter)", "1 : 5 (200g per liter)", "1 : 30 (33g per liter)"],
      correctIndex: 0,
    },
    opportunities: [
      {
        id: "fnb-1",
        role: "Specialty Barista (Student Shift)",
        company: "Brown Coffee Roastery",
        companyInitials: "BC",
        companyAccent: "from-amber-600 to-orange-700",
        stipend: "$220/mo + Tips",
        workTypeLabel: "Walkable Gig",
        workTypeCategory: "walkable",
        districtId: "toulkork",
        districtLabel: "Toul Kork",
        commuteNote: {
          rupp: "4 mins walk from RUPP",
          itc: "5 mins walk from ITC",
          cadt: "12 mins from CADT",
          puc: "12 mins from PUC",
          num: "8 mins from NUM",
        },
        scheduleNote: "4:30 PM – 9:00 PM shifts",
        matchScore: 97,
        skills: ["Latte Art", "Speed Bar", "Hospitality"],
      },
      {
        id: "fnb-2",
        role: "Flagship Experience Host",
        company: "Tube Coffee BKK1",
        companyInitials: "TC",
        companyAccent: "from-rose-500 to-red-700",
        stipend: "$195/mo",
        workTypeLabel: "Part-Time",
        workTypeCategory: "parttime",
        districtId: "bkk1",
        districtLabel: "BKK1",
        commuteNote: {
          rupp: "13 mins from RUPP",
          itc: "11 mins from ITC",
          cadt: "18 mins from CADT",
          puc: "2 mins walk from PUC",
          num: "7 mins from NUM",
        },
        scheduleNote: "Flexible around class hours",
        matchScore: 93,
        skills: ["POS Speed", "Customer Vibe", "English"],
      },
      {
        id: "fnb-3",
        role: "Campus Store Management Intern",
        company: "KOI Thé Cambodia",
        companyInitials: "KT",
        companyAccent: "from-yellow-500 to-amber-700",
        stipend: "$250/mo",
        workTypeLabel: "Paid Internship",
        workTypeCategory: "internship",
        districtId: "bkk1",
        districtLabel: "BKK1 / Toul Kork",
        commuteNote: {
          rupp: "6 mins walk from RUPP",
          itc: "6 mins walk from ITC",
          cadt: "14 mins from CADT",
          puc: "3 mins walk from PUC",
          num: "6 mins from NUM",
        },
        scheduleNote: "20 hrs/wk • Fast-track supervisor",
        matchScore: 90,
        skills: ["Inventory", "Team Lead", "Hospitality"],
      },
    ],
  },
  creator: {
    id: "creator",
    label: "Content & Creator",
    passportHeadline: "Short-Form Video & Brand Growth Passport",
    targetRoleSample: "TikTok & Reels Producer",
    targetCompanySample: "KlapYaHandz",
    baseMatch: 92,
    coreSkills: ["CapCut Pro", "TikTok Hooks", "Storyboarding", "Mobile Lighting"],
    missingSkill: {
      name: "3-Second Retention Hook",
      quizLabel: "Take the 15-sec Creator Hook quiz to hit 98% match",
      boost: 6,
      question: "What boosts short-form video retention most in the first 3 seconds?",
      options: [
        "A 10-second animated logo",
        "Visual pattern interrupt + clear curiosity hook",
        "Long text disclaimer",
      ],
      correctIndex: 1,
    },
    opportunities: [
      {
        id: "cre-1",
        role: "Short-Form Video Creator",
        company: "KlapYaHandz Media",
        companyInitials: "KY",
        companyAccent: "from-fuchsia-500 to-purple-700",
        stipend: "$290/mo",
        workTypeLabel: "Part-Time",
        workTypeCategory: "parttime",
        districtId: "toulkork",
        districtLabel: "Toul Kork",
        commuteNote: {
          rupp: "6 mins from RUPP",
          itc: "7 mins from ITC",
          cadt: "15 mins from CADT",
          puc: "12 mins from PUC",
          num: "10 mins from NUM",
        },
        scheduleNote: "Flexible studio hours",
        matchScore: 96,
        skills: ["CapCut", "Reels", "Sound Design"],
      },
      {
        id: "cre-2",
        role: "Gen-Z Creative Marketing Intern",
        company: "Chip Mong Retail",
        companyInitials: "CM",
        companyAccent: "from-orange-500 to-red-600",
        stipend: "$300/mo",
        workTypeLabel: "Paid Internship",
        workTypeCategory: "internship",
        districtId: "bkk1",
        districtLabel: "BKK1",
        commuteNote: {
          rupp: "10 mins from RUPP",
          itc: "9 mins from ITC",
          cadt: "16 mins from CADT",
          puc: "4 mins walk from PUC",
          num: "8 mins from NUM",
        },
        scheduleNote: "Flexible around classes",
        matchScore: 93,
        skills: ["Campaigns", "TikTok Live", "Copywriting"],
      },
      {
        id: "cre-3",
        role: "Weekend Event Content Crew",
        company: "Factory Phnom Penh",
        companyInitials: "FP",
        companyAccent: "from-cyan-500 to-blue-700",
        stipend: "$240/mo",
        workTypeLabel: "Walkable Gig",
        workTypeCategory: "walkable",
        districtId: "bkk1",
        districtLabel: "BKK1 / Chak Angre",
        commuteNote: {
          rupp: "18 mins from RUPP",
          itc: "16 mins from ITC",
          cadt: "22 mins from CADT",
          puc: "8 mins from PUC",
          num: "12 mins from NUM",
        },
        scheduleNote: "Sat–Sun Festival & Market Shifts",
        matchScore: 90,
        skills: ["Event Coverage", "Photography", "Social"],
      },
    ],
  },
  data: {
    id: "data",
    label: "Data & FinTech",
    passportHeadline: "Data Analytics & AI Engineering Passport",
    targetRoleSample: "Junior Data & BI Intern",
    targetCompanySample: "Wing Bank",
    baseMatch: 94,
    coreSkills: ["SQL", "Python Pandas", "PowerBI", "Prompt Engineering"],
    missingSkill: {
      name: "Cohort Retention Metrics",
      quizLabel: "Take the 15-sec FinTech Metrics quiz to hit 99% match",
      boost: 5,
      question: "Which ratio best measures daily habit formation in a mobile wallet app?",
      options: ["Total Downloads", "DAU / MAU Stickiness Ratio", "Bounce Rate"],
      correctIndex: 1,
    },
    opportunities: [
      {
        id: "dat-1",
        role: "Junior Data & BI Intern",
        company: "Wing Bank Analytics",
        companyInitials: "WG",
        companyAccent: "from-lime-500 to-green-700",
        stipend: "$340/mo",
        workTypeLabel: "Paid Internship",
        workTypeCategory: "internship",
        districtId: "monivong",
        districtLabel: "Monivong",
        commuteNote: {
          rupp: "11 mins from RUPP",
          itc: "9 mins from ITC",
          cadt: "17 mins from CADT",
          puc: "6 mins from PUC",
          num: "5 mins walk from NUM",
        },
        scheduleNote: "20 hrs/wk • Class-friendly",
        matchScore: 97,
        skills: ["SQL", "Python", "PowerBI"],
      },
      {
        id: "dat-2",
        role: "Khmer AI & NLP Research Intern",
        company: "CADT Innovation Center",
        companyInitials: "CA",
        companyAccent: "from-blue-500 to-indigo-700",
        stipend: "$310/mo",
        workTypeLabel: "Paid Internship",
        workTypeCategory: "internship",
        districtId: "chroy",
        districtLabel: "Chroy Changvar",
        commuteNote: {
          rupp: "16 mins from RUPP",
          itc: "15 mins from ITC",
          cadt: "2 mins walk from CADT",
          puc: "17 mins from PUC",
          num: "11 mins from NUM",
        },
        scheduleNote: "After 4 PM & Remote Hybrid",
        matchScore: 95,
        skills: ["Python", "Khmer NLP", "Evaluation"],
      },
      {
        id: "dat-3",
        role: "Part-Time FinTech QA Analyst",
        company: "ABA Pay / KHQR Lab",
        companyInitials: "AB",
        companyAccent: "from-sky-500 to-cyan-700",
        stipend: "$260/mo",
        workTypeLabel: "Part-Time",
        workTypeCategory: "parttime",
        districtId: "bkk1",
        districtLabel: "BKK1",
        commuteNote: {
          rupp: "13 mins from RUPP",
          itc: "11 mins from ITC",
          cadt: "19 mins from CADT",
          puc: "3 mins walk from PUC",
          num: "7 mins from NUM",
        },
        scheduleNote: "Evening & Weekend Shifts",
        matchScore: 91,
        skills: ["SQL", "QA Testing", "KHQR Flows"],
      },
    ],
  },
};

interface HeroSectionProps {
  sandboxState?: GenZSandboxState;
  onSandboxChange?: (next: GenZSandboxState) => void;
}

export function HeroSection({ sandboxState, onSandboxChange }: HeroSectionProps) {
  // Local state fallback if used standalone
  const [internalState, setInternalState] = useState<GenZSandboxState>({
    uni: "rupp",
    track: "design",
    workType: "all",
    district: "all",
  });

  const activeState = sandboxState || internalState;

  const updateState = (partial: Partial<GenZSandboxState>) => {
    const next = { ...activeState, ...partial };
    if (onSandboxChange) {
      onSandboxChange(next);
    } else {
      setInternalState(next);
    }
  };

  // Auth & Firestore Profile State (Addresses Point #2: Logged-In vs Anonymous Guest)
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [savedUserSkills, setSavedUserSkills] = useState<string[]>([]);
  const [isSyncingPassport, setIsSyncingPassport] = useState<boolean>(false);
  const [syncSuccessMessage, setSyncSuccessMessage] = useState<string>("");

  // Interactive Quiz & Fast-Track state
  const [showQuizModal, setShowQuizModal] = useState<boolean>(false);
  const [quizCompleted, setQuizCompleted] = useState<Record<TrackId, boolean>>({
    design: false,
    coding: false,
    fnb: false,
    creator: false,
    data: false,
  });
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [fastTrackedIds, setFastTrackedIds] = useState<string[]>([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        try {
          const snap = await getDoc(doc(db, "talentProfiles", user.uid));
          if (snap.exists()) {
            const data = snap.data();
            if (Array.isArray(data.skills)) {
              setSavedUserSkills(data.skills);
            }
          }
        } catch (err) {
          console.error("Failed to load user talent profile:", err);
        }
      } else {
        setSavedUserSkills([]);
      }
      setAuthLoading(false);
    });
    return unsubscribe;
  }, []);

  const currentUni = useMemo(
    () => UNIVERSITIES.find((u) => u.id === activeState.uni) || UNIVERSITIES[0],
    [activeState.uni]
  );

  const currentTrack = useMemo(
    () => TRACK_DATA[activeState.track],
    [activeState.track]
  );

  // Filter or rank the 3 opportunities based on WorkType & District selections
  const matchedOpportunities = useMemo(() => {
    const scored = currentTrack.opportunities.map((opp) => {
      let relevanceBoost = 0;
      if (activeState.workType === "all" || opp.workTypeCategory === activeState.workType) {
        relevanceBoost += 2;
      }
      if (activeState.district === "all" || opp.districtId === activeState.district) {
        relevanceBoost += 2;
      }
      return { opp, relevanceBoost };
    });

    return scored
      .sort((a, b) => b.relevanceBoost - a.relevanceBoost || b.opp.matchScore - a.opp.matchScore)
      .map((item) => item.opp);
  }, [currentTrack, activeState.workType, activeState.district]);

  const isBoosted = quizCompleted[activeState.track];
  const effectiveMatchScore = Math.min(
    99,
    currentTrack.baseMatch + (isBoosted ? currentTrack.missingSkill.boost : 0)
  );

  // Combine user's saved skills (if logged in) with track skills
  const displayedSkills = useMemo(() => {
    const combined = Array.from(new Set([...savedUserSkills, ...currentTrack.coreSkills]));
    return combined.slice(0, 5);
  }, [savedUserSkills, currentTrack.coreSkills]);

  // Persist anonymous user's sandbox draft to localStorage so Profile Builder or Sign-In can claim it
  const saveSandboxDraftLocally = () => {
    try {
      localStorage.setItem(
        "genz_sandbox_passport_draft",
        JSON.stringify({
          ...activeState,
          universityName: currentUni.fullName,
          trackLabel: currentTrack.label,
          skills: [
            ...currentTrack.coreSkills,
            ...(isBoosted ? [currentTrack.missingSkill.name] : []),
          ],
          matchScore: effectiveMatchScore,
          savedAt: new Date().toISOString(),
        })
      );
    } catch {
      // ignore storage errors
    }
  };

  // Sign in / Sign up for Anonymous users right from the Passport Card
  const handleClaimPassportWithGoogle = async () => {
    saveSandboxDraftLocally();
    const provider = new GoogleAuthProvider();
    try {
      setIsSyncingPassport(true);
      const result = await signInWithPopup(auth, provider);
      if (result.user) {
        const userRef = doc(db, "talentProfiles", result.user.uid);
        const existingSnap = await getDoc(userRef);
        const existingData = existingSnap.exists() ? existingSnap.data() : {};
        const mergedSkills = Array.from(
          new Set([
            ...(Array.isArray(existingData.skills) ? existingData.skills : []),
            ...currentTrack.coreSkills,
            ...(isBoosted ? [currentTrack.missingSkill.name] : []),
          ])
        );

        await setDoc(
          userRef,
          {
            ...existingData,
            userId: result.user.uid,
            summary:
              existingData.summary ||
              `${currentUni.shortName} student specializing in ${currentTrack.label}. Open to ${
                WORK_TYPES.find((w) => w.id === activeState.workType)?.label ||
                "Part-Time & Internships"
              }.`,
            skills: mergedSkills,
          },
          { merge: true }
        );
        setSavedUserSkills(mergedSkills);
        setSyncSuccessMessage("Passport claimed & saved to your Talent Dashboard!");
        setTimeout(() => setSyncSuccessMessage(""), 4000);
      }
    } catch (err) {
      console.error("Google sign-in claim failed:", err);
    } finally {
      setIsSyncingPassport(false);
    }
  };

  // Sync current sandbox track to Firestore for already logged-in users
  const handleSyncToProfile = async () => {
    if (!currentUser) return;
    try {
      setIsSyncingPassport(true);
      const userRef = doc(db, "talentProfiles", currentUser.uid);
      const existingSnap = await getDoc(userRef);
      const existingData = existingSnap.exists() ? existingSnap.data() : {};
      const mergedSkills = Array.from(
        new Set([
          ...(Array.isArray(existingData.skills) ? existingData.skills : []),
          ...currentTrack.coreSkills,
          ...(isBoosted ? [currentTrack.missingSkill.name] : []),
        ])
      );

      await setDoc(
        userRef,
        {
          ...existingData,
          userId: currentUser.uid,
          summary:
            existingData.summary ||
            `${currentUni.shortName} student specializing in ${currentTrack.label}.`,
          skills: mergedSkills,
        },
        { merge: true }
      );
      setSavedUserSkills(mergedSkills);
      setSyncSuccessMessage("Synced to your Talent Profile!");
      setTimeout(() => setSyncSuccessMessage(""), 3500);
    } catch (err) {
      console.error("Failed to sync passport:", err);
    } finally {
      setIsSyncingPassport(false);
    }
  };

  const handleAnswerQuiz = (idx: number) => {
    setSelectedQuizOption(idx);
    if (idx === currentTrack.missingSkill.correctIndex) {
      setTimeout(() => {
        setQuizCompleted((prev) => ({ ...prev, [activeState.track]: true }));
        setShowQuizModal(false);
        setSelectedQuizOption(null);
      }, 600);
    }
  };

  const toggleFastTrack = (id: string) => {
    setFastTrackedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-20 pb-24 overflow-hidden bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300">
      {/* Subtle Ambient Background Gradients */}
      <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-cyan-200/35 dark:bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-lime-200/35 dark:bg-lime-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10 relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* =====================================================================
              LEFT COLUMN: Headline + Spec-Exact Interactive Mad-Libs Prompt (6 cols)
             ===================================================================== */}
          <div className="lg:col-span-6 space-y-8 lg:sticky lg:top-24">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span className="text-cyan-600 dark:text-cyan-400">Cambodia Gen-Z Career Engine</span>
                <span aria-hidden="true">·</span>
                <span>{currentUni.studentCount}</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[0.95] text-slate-900 dark:text-white text-balance">
                Stop{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600 dark:from-cyan-400 dark:to-blue-500">
                  Applying.
                </span>
                <br />
                Start{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-500 to-emerald-600 dark:from-lime-400 dark:to-emerald-400">
                  Matching.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                No resume required to test-drive your career fit. Customize the sentence below and watch your{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  Skill Passport
                </span>{" "}
                and live Phnom Penh gigs morph immediately.
              </p>
            </motion.div>

            {/* SPEC-EXACT INTERACTIVE SENTENCE BUILDER:
                "I'm a student at [RUPP ▾] into [UI/UX & Design ▾] looking for [Part-Time / Paid Internships ▾] near [Toul Kork / BKK1 ▾]." */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="rounded-3xl bg-white dark:bg-slate-900/95 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-7 shadow-xl shadow-slate-900/5 dark:shadow-none space-y-5"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Interactive Live Match Sandbox
                </span>
                <button
                  type="button"
                  onClick={() => {
                    updateState({
                      uni: "rupp",
                      track: "design",
                      workType: "all",
                      district: "all",
                    });
                    setShowQuizModal(false);
                  }}
                  className="text-xs font-medium text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 inline-flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              </div>

              <div className="text-lg sm:text-xl font-semibold leading-[2.1] text-slate-800 dark:text-slate-100">
                <span>&ldquo;I&apos;m a student at </span>

                {/* 1. [RUPP ▾] */}
                <label className="inline-block relative mx-1 align-baseline">
                  <span className="sr-only">University</span>
                  <select
                    value={activeState.uni}
                    onChange={(e) => updateState({ uni: e.target.value as UniversityId })}
                    className="appearance-none bg-cyan-500/10 hover:bg-cyan-500/20 dark:bg-cyan-400/15 dark:hover:bg-cyan-400/25 text-cyan-700 dark:text-cyan-300 font-extrabold px-3 py-1 pr-7 rounded-xl border border-cyan-500/30 focus:outline-none focus:ring-2 focus:ring-cyan-500 cursor-pointer transition-colors"
                  >
                    {UNIVERSITIES.map((uni) => (
                      <option
                        key={uni.id}
                        value={uni.id}
                        className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                      >
                        {uni.shortName}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-cyan-600 dark:text-cyan-400">
                    ▾
                  </span>
                </label>

                <span> into </span>

                {/* 2. [UI/UX & Design ▾] */}
                <label className="inline-block relative mx-1 align-baseline">
                  <span className="sr-only">Interest Track</span>
                  <select
                    value={activeState.track}
                    onChange={(e) => {
                      updateState({ track: e.target.value as TrackId });
                      setShowQuizModal(false);
                      setSelectedQuizOption(null);
                    }}
                    className="appearance-none bg-lime-500/15 hover:bg-lime-500/25 dark:bg-lime-400/15 dark:hover:bg-lime-400/25 text-lime-800 dark:text-lime-300 font-extrabold px-3 py-1 pr-7 rounded-xl border border-lime-500/30 focus:outline-none focus:ring-2 focus:ring-lime-500 cursor-pointer transition-colors"
                  >
                    {Object.values(TRACK_DATA).map((t) => (
                      <option
                        key={t.id}
                        value={t.id}
                        className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                      >
                        {t.label}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-lime-700 dark:text-lime-300">
                    ▾
                  </span>
                </label>

                <span> looking for </span>

                {/* 3. [Part-Time / Paid Internships ▾] */}
                <label className="inline-block relative mx-1 align-baseline">
                  <span className="sr-only">Work Type</span>
                  <select
                    value={activeState.workType}
                    onChange={(e) =>
                      updateState({ workType: e.target.value as WorkTypeFilter })
                    }
                    className="appearance-none bg-blue-500/10 hover:bg-blue-500/20 dark:bg-blue-400/15 dark:hover:bg-blue-400/25 text-blue-700 dark:text-blue-300 font-extrabold px-3 py-1 pr-7 rounded-xl border border-blue-500/30 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer transition-colors"
                  >
                    {WORK_TYPES.map((w) => (
                      <option
                        key={w.id}
                        value={w.id}
                        className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                      >
                        {w.label}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-blue-600 dark:text-blue-300">
                    ▾
                  </span>
                </label>

                <span> near </span>

                {/* 4. [Toul Kork / BKK1 ▾] */}
                <label className="inline-block relative mx-1 align-baseline">
                  <span className="sr-only">District</span>
                  <select
                    value={activeState.district}
                    onChange={(e) =>
                      updateState({ district: e.target.value as DistrictFilter })
                    }
                    className="appearance-none bg-emerald-500/10 hover:bg-emerald-500/20 dark:bg-emerald-400/15 dark:hover:bg-emerald-400/25 text-emerald-800 dark:text-emerald-300 font-extrabold px-3 py-1 pr-7 rounded-xl border border-emerald-500/30 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer transition-colors"
                  >
                    {DISTRICTS.map((d) => (
                      <option
                        key={d.id}
                        value={d.id}
                        className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                      >
                        {d.label}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-emerald-700 dark:text-emerald-300">
                    ▾
                  </span>
                </label>

                <span>.&rdquo;</span>
              </div>

              {/* Quick Auth-Aware Explanation Footer inside Sandbox */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>
                  {currentUser
                    ? `Signed in as ${currentUser.displayName || currentUser.email} · Live Passport Active`
                    : "Guest Mode · Previewing anonymous Skill Passport draft"}
                </span>
                <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">
                  {matchedOpportunities.length} instant matches ready
                </span>
              </div>
            </motion.div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              {currentUser ? (
                <button
                  type="button"
                  onClick={handleSyncToProfile}
                  disabled={isSyncingPassport}
                  className="px-7 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold rounded-xl hover:opacity-95 transition-all shadow-lg flex items-center gap-2.5 cursor-pointer"
                >
                  <UserCheck className="w-5 h-5 text-lime-400 dark:text-lime-600" />
                  <span>
                    {isSyncingPassport
                      ? "Saving to Talent Profile..."
                      : "Save Match to My Talent Dashboard"}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleClaimPassportWithGoogle}
                  disabled={isSyncingPassport}
                  className="px-7 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold rounded-xl hover:opacity-95 transition-all shadow-lg flex items-center gap-2.5 cursor-pointer"
                >
                  <LogIn className="w-5 h-5 text-cyan-400 dark:text-cyan-600" />
                  <span>
                    {isSyncingPassport
                      ? "Claiming Passport..."
                      : "Claim & Save My Skill Passport (Free Sign-Up)"}
                  </span>
                </button>
              )}

              <Link
                href="/profile-builder"
                onClick={saveSandboxDraftLocally}
                className="px-6 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl font-bold hover:border-cyan-500 transition-colors flex items-center gap-2 text-slate-800 dark:text-slate-200"
              >
                <Sparkles className="w-4 h-4 text-cyan-500" />
                <span>Open AI Profile Builder</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {syncSuccessMessage && (
              <p className="text-xs font-bold text-lime-600 dark:text-lime-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                {syncSuccessMessage}
              </p>
            )}
          </div>

          {/* =====================================================================
              RIGHT COLUMN: Live-Morphing 3D Deck (6 cols)
              1. Your Generated Skill Passport (Guest Draft vs Logged-In Verified)
              2. 3 Live Matching Opportunities with Stipend Badges
              3. 1 Missing Skill Unlock Quiz
             ===================================================================== */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeState.uni}-${activeState.track}-${activeState.workType}-${activeState.district}`}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                className="space-y-4"
              >
                {/* ---------------------------------------------------------------
                    CARD 1: YOUR GENERATED SKILL PASSPORT
                    (Handles both Anonymous Guest Preview & Logged-In User Mode)
                   --------------------------------------------------------------- */}
                <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 shadow-2xl shadow-slate-900/10 dark:shadow-none space-y-5">
                  {/* Top Status Bar: Distinguishes Anonymous Guest vs Logged-In User */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span className="text-slate-400">01.</span>
                      <span className="text-slate-900 dark:text-white">
                        Your Generated Skill Passport
                      </span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                        ·
                      </span>
                      {!authLoading && currentUser ? (
                        <span className="text-lime-600 dark:text-lime-400 inline-flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          Verified Member Passport
                        </span>
                      ) : (
                        <span className="text-amber-600 dark:text-amber-400 inline-flex items-center gap-1">
                          <Lock className="w-3.5 h-3.5" />
                          Anonymous Guest Preview (Unclaimed)
                        </span>
                      )}
                    </div>

                    {!authLoading && currentUser ? (
                      <Link
                        href="/talent-dashboard"
                        className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
                      >
                        <span>Edit in Dashboard</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={handleClaimPassportWithGoogle}
                        className="text-xs font-bold text-cyan-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>Sign in to claim</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Identity & Match Headline */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-lg shadow-md ${
                          currentUser
                            ? "bg-gradient-to-br from-cyan-500 to-blue-600 text-white"
                            : "bg-slate-100 dark:bg-slate-800 border border-dashed border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                        }`}
                      >
                        {currentUser
                          ? (currentUser.displayName || "ST")
                              .split(" ")
                              .map((n) => n[0])
                              .join("")
                              .slice(0, 2)
                              .toUpperCase()
                          : currentUni.shortName.slice(0, 2)}
                      </div>

                      <div>
                        <div className="flex items-center gap-1.5">
                          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                            {currentUser
                              ? currentUser.displayName || "Verified Student"
                              : `${currentUni.shortName} Student (Guest Draft)`}
                          </h2>
                          {currentUser && (
                            <ShieldCheck className="w-4 h-4 text-cyan-500 shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {currentTrack.passportHeadline} · Near{" "}
                          {DISTRICTS.find((d) => d.id === activeState.district)?.label}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-2xl font-black font-mono tabular-nums text-lime-600 dark:text-lime-400">
                        {effectiveMatchScore}% Match
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        for {currentTrack.targetRoleSample} @ {currentTrack.targetCompanySample}
                      </div>
                    </div>
                  </div>

                  {/* Verified / Pre-Matched Skills */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>
                        {currentUser
                          ? "Your Synced + Track Skills"
                          : "Pre-Matched Track Skills (Claim to verify)"}
                      </span>
                      <span className="font-mono tabular-nums">
                        {isBoosted ? "5/5 Unlocked" : "4/5 Unlocked"}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {displayedSkills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-500" />
                          {skill}
                        </span>
                      ))}
                      {isBoosted && (
                        <span className="px-3 py-1 rounded-lg bg-lime-500/15 border border-lime-500/30 text-xs font-bold text-lime-700 dark:text-lime-300 inline-flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-lime-500" />
                          {currentTrack.missingSkill.name} (+{currentTrack.missingSkill.boost}%)
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* ---------------------------------------------------------------
                    CARD 2: 3 LIVE MATCHING OPPORTUNITIES
                   --------------------------------------------------------------- */}
                <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 shadow-xl shadow-slate-900/5 dark:shadow-none space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span className="text-slate-400">02.</span>
                      <span className="text-slate-900 dark:text-white">
                        3 Live Matching Opportunities
                      </span>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Tailored for {currentUni.shortName} · {currentTrack.label}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {matchedOpportunities.map((opp) => {
                      const isFastTracked = fastTrackedIds.includes(opp.id);
                      return (
                        <div
                          key={opp.id}
                          className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <div
                              className={`w-11 h-11 rounded-xl bg-gradient-to-br ${opp.companyAccent} flex items-center justify-center text-white font-bold text-xs shrink-0 mt-0.5`}
                            >
                              {opp.companyInitials}
                            </div>
                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                                  {opp.role}
                                </h3>
                                <span className="text-xs text-slate-400">·</span>
                                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                                  {opp.company}
                                </span>
                              </div>
                              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                                <span className="inline-flex items-center gap-1 text-slate-700 dark:text-slate-200 font-medium">
                                  <MapPin className="w-3 h-3 text-cyan-500" />
                                  {opp.commuteNote[activeState.uni]}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="w-3 h-3 text-lime-500" />
                                  {opp.scheduleNote}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-200/60 dark:border-slate-700/60">
                            <div className="text-left sm:text-right">
                              <span className="text-sm font-black font-mono tabular-nums text-lime-700 dark:text-lime-400">
                                {opp.stipend}
                              </span>
                              <span className="block text-[11px] font-mono tabular-nums text-slate-400">
                                {opp.matchScore}% Match
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => toggleFastTrack(opp.id)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                                isFastTracked
                                  ? "bg-lime-500 text-slate-950"
                                  : "bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:opacity-90"
                              }`}
                            >
                              {isFastTracked ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  Matched
                                </>
                              ) : (
                                <>
                                  <Send className="w-3 h-3" />
                                  1-Click Match
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* ---------------------------------------------------------------
                    CARD 3: 1 MISSING SKILL UNLOCK
                   --------------------------------------------------------------- */}
                <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-5 shadow-lg shadow-slate-900/5 dark:shadow-none">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-xs font-bold">
                          <span className="text-slate-400">03.</span>
                          <span className="text-slate-900 dark:text-white">
                            1 Missing Skill Unlock
                          </span>
                          <span className="text-amber-600 dark:text-amber-400 font-mono tabular-nums">
                            +{currentTrack.missingSkill.boost}% Match
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                          {isBoosted
                            ? `Unlocked "${currentTrack.missingSkill.name}"! You hit ${effectiveMatchScore}% match.`
                            : currentTrack.missingSkill.quizLabel}
                        </p>
                      </div>
                    </div>

                    {!isBoosted && (
                      <button
                        type="button"
                        onClick={() => setShowQuizModal((prev) => !prev)}
                        className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shrink-0 transition-colors cursor-pointer"
                      >
                        {showQuizModal ? "Hide Quiz" : "Take 15s Skill Check"}
                      </button>
                    )}
                  </div>

                  <AnimatePresence>
                    {showQuizModal && !isBoosted && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                          <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                            {currentTrack.missingSkill.question}
                          </p>
                          <div className="grid sm:grid-cols-3 gap-2">
                            {currentTrack.missingSkill.options.map((opt, idx) => {
                              const isSelected = selectedQuizOption === idx;
                              const isCorrect = idx === currentTrack.missingSkill.correctIndex;
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => handleAnswerQuiz(idx)}
                                  className={`text-left px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                    isSelected
                                      ? isCorrect
                                        ? "bg-lime-500/20 border-lime-500 text-lime-800 dark:text-lime-300"
                                        : "bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300"
                                      : "bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 hover:border-cyan-500"
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom Live Activity Strip */}
      <div className="absolute bottom-0 w-full bg-white/70 dark:bg-slate-900/60 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800 py-3 overflow-hidden">
        <div className="container mx-auto px-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-bold text-slate-900 dark:text-white">Live Campus Pulse</span>
            <span aria-hidden="true">·</span>
            <span>{currentUni.studentCount}</span>
            <span aria-hidden="true">·</span>
            <span>45 paid internships & walkable gigs active today</span>
            <span aria-hidden="true">·</span>
            <span>1,200+ MPTC Digital Skill Passports issued</span>
          </div>
          <Link
            href="/talent-dashboard"
            className="font-semibold text-cyan-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
          >
            <span>Open Talent Dashboard</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
