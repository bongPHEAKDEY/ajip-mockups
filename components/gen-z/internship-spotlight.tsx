"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Play, Send, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { GenZSandboxState, TrackId, UNIVERSITIES } from "./hero-section";

interface SpotlightInternship {
  id: number;
  role: string;
  company: string;
  track: TrackId;
  stipend: string;
  match: number;
  color: string;
  image: string;
}

const internships: SpotlightInternship[] = [
  {
    id: 1,
    role: "Frontend Developer",
    company: "Smart Axiata",
    track: "coding",
    stipend: "$350/mo",
    match: 98,
    color: "from-green-400 to-emerald-600",
    image: "https://picsum.photos/seed/coding/400/500",
  },
  {
    id: 2,
    role: "UX/UI Designer",
    company: "ABA Bank",
    track: "design",
    stipend: "$320/mo",
    match: 96,
    color: "from-blue-400 to-indigo-600",
    image: "https://picsum.photos/seed/design/400/500",
  },
  {
    id: 3,
    role: "Digital Content Creator",
    company: "Chip Mong",
    track: "creator",
    stipend: "$300/mo",
    match: 93,
    color: "from-orange-400 to-red-600",
    image: "https://picsum.photos/seed/marketing/400/500",
  },
  {
    id: 4,
    role: "Data & BI Analyst",
    company: "Wing Bank",
    track: "data",
    stipend: "$340/mo",
    match: 95,
    color: "from-purple-400 to-pink-600",
    image: "https://picsum.photos/seed/analytics/400/500",
  },
  {
    id: 5,
    role: "Specialty Roastery Intern",
    company: "Brown Coffee",
    track: "fnb",
    stipend: "$240/mo",
    match: 94,
    color: "from-amber-500 to-orange-700",
    image: "https://picsum.photos/seed/roastery/400/500",
  },
];

interface InternshipSpotlightProps {
  sandboxState?: GenZSandboxState;
}

export function InternshipSpotlight({ sandboxState }: InternshipSpotlightProps) {
  const [appliedIds, setAppliedIds] = useState<number[]>([]);
  const activeUni = UNIVERSITIES.find((u) => u.id === sandboxState?.uni);

  const sortedInternships = [...internships].sort((a, b) => {
    if (!sandboxState) return 0;
    const aMatch = a.track === sandboxState.track ? 1 : 0;
    const bMatch = b.track === sandboxState.track ? 1 : 0;
    return bMatch - aMatch;
  });

  const toggleApply = (id: number) => {
    setAppliedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="internship-spotlight"
      className="py-20 bg-slate-50 dark:bg-slate-950 overflow-hidden transition-colors duration-300"
    >
      <div className="container mx-auto px-4 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-2">
            THE{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600 dark:from-cyan-400 dark:to-blue-500">
              SPOTLIGHT.
            </span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            High-growth paid internships prioritized for{" "}
            <span className="font-semibold text-slate-900 dark:text-white">
              {activeUni ? activeUni.shortName : "Cambodia"}
            </span>{" "}
            students.
          </p>
        </div>
      </div>

      {/* Horizontal Scroll Container */}
      <div className="flex gap-6 overflow-x-auto pb-10 px-4 md:px-10 snap-x snap-mandatory scrollbar-hide">
        {sortedInternships.map((job) => {
          const isApplied = appliedIds.includes(job.id);
          const isTrackHighlighted = sandboxState?.track === job.track;

          return (
            <motion.div
              key={job.id}
              whileHover={{ scale: 1.02, y: -5 }}
              className={`relative flex-shrink-0 w-[300px] md:w-[380px] h-[490px] rounded-3xl overflow-hidden snap-center group border bg-white dark:bg-slate-900 shadow-xl dark:shadow-none transition-all ${
                isTrackHighlighted
                  ? "border-cyan-500 ring-2 ring-cyan-500/30"
                  : "border-slate-200 dark:border-white/10"
              }`}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <Image
                  src={job.image}
                  alt={job.role}
                  fill
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Video Overlay */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-500 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 text-white fill-white" />
                  </div>
                </div>
              </div>

              {/* Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />

              {/* Top Badges */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between z-10">
                <span className="bg-slate-950/70 backdrop-blur-md text-white px-3 py-1 rounded-lg text-xs font-mono tabular-nums font-bold border border-white/15">
                  {job.stipend}
                </span>
                <span className="bg-white/90 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-white/20 px-3 py-1 rounded-lg text-xs font-bold font-mono tabular-nums text-lime-600 dark:text-lime-400 shadow-lg">
                  {job.match}% Match
                </span>
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-0 left-0 w-full p-6 z-10">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${job.color} mb-4 shadow-lg`} />

                <h3 className="text-2xl font-bold text-white mb-1">{job.role}</h3>
                <p className="text-slate-300 font-medium mb-5">{job.company}</p>

                <button
                  type="button"
                  onClick={() => toggleApply(job.id)}
                  className={`w-full h-12 font-bold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer ${
                    isApplied
                      ? "bg-lime-500 text-slate-950"
                      : "bg-blue-600 hover:bg-blue-500 text-white"
                  }`}
                >
                  {isApplied ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Fast-Tracked via Telegram
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      1-Click Apply via Telegram
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
