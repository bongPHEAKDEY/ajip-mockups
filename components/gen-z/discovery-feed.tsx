"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { MapPin, Heart, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { GenZSandboxState, DISTRICTS } from "./hero-section";

const gigs = [
  {
    id: 1,
    role: "Specialty Barista",
    company: "Brown Coffee",
    district: "bkk1",
    location: "BKK1 (0.5km)",
    shift: "After 4 PM Shift",
    pay: "$220/mo + Tips",
    image: "https://picsum.photos/seed/coffee/400/300",
  },
  {
    id: 2,
    role: "Retail Experience Host",
    company: "Aeon Mall",
    district: "toulkork",
    location: "Sen Sok / TK (1.5km)",
    shift: "Weekend Only",
    pay: "$190/mo",
    image: "https://picsum.photos/seed/shopping/400/300",
  },
  {
    id: 3,
    role: "Short-Form Creator",
    company: "KlapYaHandz",
    district: "toulkork",
    location: "Toul Kork (1.0km)",
    shift: "Flexible Hours",
    pay: "$290/mo",
    image: "https://picsum.photos/seed/camera/400/300",
  },
  {
    id: 4,
    role: "Festival & Event Crew",
    company: "Factory Phnom Penh",
    district: "bkk1",
    location: "Chak Angre / BKK1",
    shift: "Weekend Events",
    pay: "$25/day",
    image: "https://picsum.photos/seed/party/400/300",
  },
];

interface DiscoveryFeedProps {
  sandboxState?: GenZSandboxState;
}

export function DiscoveryFeed({ sandboxState }: DiscoveryFeedProps) {
  const [likedIds, setLikedIds] = useState<number[]>([]);
  const [appliedIds, setAppliedIds] = useState<number[]>([]);

  const activeDistrict = DISTRICTS.find((d) => d.id === sandboxState?.district);

  const toggleLike = (id: number) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleApply = (id: number) => {
    setAppliedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="discovery-feed"
      className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-2">
            DISCOVERY{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-500 to-green-600 dark:from-lime-400 dark:to-green-500">
              FEED.
            </span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Walkable part-time & weekend gigs near{" "}
            <span className="font-semibold text-slate-900 dark:text-white">
              {activeDistrict ? activeDistrict.label : "Toul Kork / BKK1"}
            </span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {gigs.map((gig) => {
            const isLiked = likedIds.includes(gig.id);
            const isApplied = appliedIds.includes(gig.id);

            return (
              <motion.div
                key={gig.id}
                whileHover={{ scale: 1.02 }}
                className="relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-white/5 group shadow-lg dark:shadow-none"
              >
                <div className="h-60 w-full relative">
                  <Image
                    src={gig.image}
                    alt={gig.role}
                    fill
                    referrerPolicy="no-referrer"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1 shadow-sm z-10">
                    <MapPin className="w-3 h-3 text-cyan-500" />
                    {gig.location}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className="bg-white/90 dark:bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold text-slate-900 dark:text-white shadow-sm">
                      {gig.shift}
                    </span>
                    <span className="bg-lime-400 text-slate-950 px-2.5 py-1 rounded-lg text-xs font-black font-mono tabular-nums">
                      {gig.pay}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-0.5">
                    {gig.role}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">
                    {gig.company}
                  </p>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleLike(gig.id)}
                      aria-label="Save gig"
                      className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                        isLiked
                          ? "bg-rose-500/10 border-rose-500/30 text-rose-500"
                          : "bg-slate-100 dark:bg-white/5 border-transparent text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isLiked ? "fill-rose-500" : ""}`} />
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleApply(gig.id)}
                      className={`flex-1 py-2.5 px-4 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        isApplied
                          ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950"
                          : "bg-lime-400 hover:bg-lime-500 text-slate-950"
                      }`}
                    >
                      {isApplied ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Application Sent
                        </>
                      ) : (
                        "1-Click Apply"
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
