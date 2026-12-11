"use client";

import { motion } from "motion/react";
import { Trophy, Users, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { GenZSandboxState, UNIVERSITIES, UniversityId } from "./hero-section";

const CAMPUS_HIRES: Record<
  UniversityId,
  { name: string; company: string; role: string; time: string }[]
> = {
  rupp: [
    { name: "Sokha Chan", company: "Smart Axiata", role: "Junior Product Designer", time: "2h ago" },
    { name: "Vireak Lim", company: "ABA Bank", role: "Frontend React Intern", time: "5h ago" },
    { name: "Nary Tep", company: "Brown Coffee", role: "Specialty Barista (TK)", time: "1d ago" },
  ],
  itc: [
    { name: "Pich Vanak", company: "Wing Bank", role: "FinTech API Intern", time: "1h ago" },
    { name: "Kosal Meas", company: "Smart Axiata", role: "Network & Cloud Intern", time: "4h ago" },
    { name: "Bopha Srun", company: "Chip Mong", role: "QA Automation Intern", time: "1d ago" },
  ],
  cadt: [
    { name: "Sreyneang Ly", company: "CADT Innovation Lab", role: "Khmer NLP Researcher", time: "3h ago" },
    { name: "Rithy Chhay", company: "ABA Bank", role: "Mobile App Intern", time: "6h ago" },
    { name: "Dara Kem", company: "STEM Cambodia", role: "Weekend Coding Mentor", time: "2d ago" },
  ],
  puc: [
    { name: "Malis Keo", company: "KlapYaHandz", role: "Short-Form Video Creator", time: "2h ago" },
    { name: "Channary Ouk", company: "Tube Coffee BKK1", role: "Flagship Host", time: "7h ago" },
    { name: "Sovann Heng", company: "Factory Phnom Penh", role: "Community Intern", time: "1d ago" },
  ],
  num: [
    { name: "Piseth Seng", company: "Wing Bank", role: "Data & BI Intern", time: "3h ago" },
    { name: "Kanha Ros", company: "ABA Bank", role: "Digital Product Intern", time: "8h ago" },
    { name: "Vichet Chea", company: "KOI Thé", role: "Campus Brand Ambassador", time: "1d ago" },
  ],
};

interface UniversityHubProps {
  sandboxState?: GenZSandboxState;
  onSelectUniversity?: (uni: UniversityId) => void;
}

export function UniversityHub({ sandboxState, onSelectUniversity }: UniversityHubProps) {
  const [radarActive, setRadarActive] = useState(true);
  const [joinedCampuses, setJoinedCampuses] = useState<UniversityId[]>([]);

  const activeUniId: UniversityId = sandboxState?.uni || "rupp";
  const activeUni = UNIVERSITIES.find((u) => u.id === activeUniId) || UNIVERSITIES[0];
  const hires = CAMPUS_HIRES[activeUniId] || CAMPUS_HIRES.rupp;
  const isJoined = joinedCampuses.includes(activeUniId);

  const toggleJoin = () => {
    setJoinedCampuses((prev) =>
      prev.includes(activeUniId)
        ? prev.filter((id) => id !== activeUniId)
        : [...prev, activeUniId]
    );
  };

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950 relative overflow-hidden transition-colors duration-300">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Left: Content */}
          <div className="lg:w-1/2 space-y-6">
            <div className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              University Hub · {activeUni.defaultDistrict}
            </div>

            <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white leading-tight">
              CAMPUS <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-blue-400 dark:to-indigo-500">
                RADAR.
              </span>
            </h2>

            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-md">
              Find gigs within walking distance of your{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                {activeUni.shortName}
              </span>{" "}
              classes. Switch campuses below to see live hires from your school.
            </p>

            {/* Interactive Campus Switcher */}
            <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-200/70 dark:bg-slate-900 rounded-xl w-fit border border-slate-300/60 dark:border-slate-800">
              {UNIVERSITIES.map((uni) => {
                const active = uni.id === activeUniId;
                return (
                  <button
                    key={uni.id}
                    type="button"
                    onClick={() => onSelectUniversity?.(uni.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {uni.shortName}
                  </button>
                );
              })}
            </div>

            {/* Walkable Radar Toggle */}
            <div className="flex items-center gap-4 p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-fit shadow-md dark:shadow-none">
              <button
                type="button"
                aria-label="Toggle Walkable Gigs Radar"
                className={`w-14 h-8 rounded-full p-1 cursor-pointer transition-colors duration-300 ${
                  radarActive ? "bg-lime-500" : "bg-slate-200 dark:bg-slate-700"
                }`}
                onClick={() => setRadarActive(!radarActive)}
              >
                <motion.div
                  className="w-6 h-6 bg-white rounded-full shadow-md"
                  animate={{ x: radarActive ? 24 : 0 }}
                />
              </button>
              <div>
                <p className="font-bold text-slate-900 dark:text-white text-sm">
                  Walkable Gigs Near {activeUni.shortName}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {radarActive
                    ? `Radar Active (1km around ${activeUni.defaultDistrict})`
                    : "Radar Paused"}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Leaderboard / Hub UI */}
          <div className="lg:w-1/2 w-full">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-7 sm:p-8 relative shadow-xl dark:shadow-none">
              {/* Campus Identity Badge */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-500" />
                  <span>Top {activeUni.shortName} Hires This Week</span>
                </h3>
                <span className="text-xs font-black font-mono px-3 py-1 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900">
                  {activeUni.shortName}
                </span>
              </div>

              <div className="space-y-3.5">
                {hires.map((hire, idx) => (
                  <div
                    key={hire.name}
                    className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-800"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-xs font-bold font-mono text-white shrink-0">
                      #{idx + 1}
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900 dark:text-white text-sm truncate">
                        {hire.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {hire.role} at{" "}
                        <span className="font-semibold text-lime-600 dark:text-lime-400">
                          {hire.company}
                        </span>
                      </p>
                    </div>
                    <div className="ml-auto text-xs font-mono tabular-nums text-slate-400 shrink-0">
                      {hire.time}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                <span>{activeUni.studentCount}</span>
                <button
                  type="button"
                  onClick={toggleJoin}
                  className="text-cyan-600 dark:text-cyan-400 hover:underline font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  {isJoined ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-lime-500" />
                      <span>Joined {activeUni.shortName} Hub</span>
                    </>
                  ) : (
                    <>
                      <span>Join {activeUni.shortName} Hub</span>
                      <Users className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
