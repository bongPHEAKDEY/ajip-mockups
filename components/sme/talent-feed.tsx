"use client";

import { motion } from "motion/react";
import { Star, CheckCircle, ArrowRight, Play } from "lucide-react";
import Image from "next/image";

const talent = [
  {
    id: 1,
    type: "Fresh Talent",
    role: "Barista & Social Media",
    name: "Sokha",
    image: "https://picsum.photos/seed/barista/400/500",
    badge: "MPTC Certified",
    score: "9.2/10 Soft Skills",
    color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  },
  {
    id: 2,
    type: "Fractional Expert",
    role: "Cafe Operations Manager",
    name: "Vireak",
    image: "https://picsum.photos/seed/manager/400/500",
    badge: "Verified Impact",
    score: "Scaled 3 Shops in BKK1",
    color: "bg-blue-100 text-[#005EAA] dark:bg-blue-900/30 dark:text-blue-400",
  },
  {
    id: 3,
    type: "Bundle Deal",
    role: "Full Cafe Setup",
    name: "Team Bundle",
    image: "https://picsum.photos/seed/cafe/400/500",
    badge: "Save $150",
    score: "Expert + 2 Interns",
    color: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  },
];

export function TalentFeed() {
  return (
    <section className="py-12 bg-slate-50 dark:bg-slate-950 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
            Top Matches for You
          </h2>
          <button className="text-[#005EAA] dark:text-blue-400 font-bold flex items-center gap-1 hover:underline">
            See All <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-8 px-4 md:px-0 snap-x snap-mandatory scrollbar-hide">
          {talent.map((person) => (
            <motion.div
              key={person.id}
              whileHover={{ y: -5 }}
              className="relative flex-shrink-0 w-[280px] md:w-[320px] rounded-3xl overflow-hidden snap-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-lg dark:shadow-none group cursor-pointer"
            >
              {/* Image */}
              <div className="h-64 w-full relative">
                <Image
                  src={person.image}
                  alt={person.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Type Badge */}
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${person.color} backdrop-blur-md shadow-sm`}>
                  {person.type}
                </div>

                {/* Video Play Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30">
                    <Play className="w-5 h-5 text-white fill-white ml-1" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{person.role}</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">{person.name}</p>
                  </div>
                  {person.type === "Fractional Expert" && (
                    <CheckCircle className="w-5 h-5 text-blue-500 fill-blue-100 dark:fill-blue-900" />
                  )}
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{person.score}</span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-white/5">
                  <span className="text-xs font-medium text-slate-400">{person.badge}</span>
                  <button className="bg-[#005EAA] hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-bold transition-colors shadow-md">
                    View Profile
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
