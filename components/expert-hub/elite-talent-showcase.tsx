"use client";

import { motion } from "motion/react";
import { Play, ShieldCheck, ArrowRight, Zap, Calendar, FileText } from "lucide-react";
import Image from "next/image";

const ELITE_EXPERTS = [
  {
    id: 1,
    name: "Sophea Chen",
    role: "Fractional CFO",
    impact: "Scaled Smart Axiata Digital Adoption by 30%",
    matchScore: 98,
    image: "https://picsum.photos/seed/sophea/400/500",
    tags: ["Financial Strategy", "M&A", "Tech"],
    videoPreview: true,
  },
  {
    id: 2,
    name: "David Kim",
    role: "Growth Lead",
    impact: "3x ROAS for Grab Superapp Launch",
    matchScore: 95,
    image: "https://picsum.photos/seed/david/400/500",
    tags: ["Growth Hacking", "Paid Ads", "B2C"],
    videoPreview: true,
  },
  {
    id: 3,
    name: "Vanna Ly",
    role: "HR Director",
    impact: "0% Turnover at ABA Bank IT Dept",
    matchScore: 92,
    image: "https://picsum.photos/seed/vanna/400/500",
    tags: ["Culture", "Recruitment", "Retention"],
    videoPreview: true,
  },
];

export function EliteTalentShowcase() {
  return (
    <section className="py-20 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-yellow-400/10 text-yellow-600 dark:text-yellow-400 text-xs font-bold uppercase tracking-wider border border-yellow-400/20">
                Top 3% Vetted
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white">
              Featured Elite Talent
            </h2>
          </div>
          <button className="hidden md:flex items-center gap-2 text-slate-500 hover:text-purple-600 transition-colors font-medium">
            View All Elite Experts <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {ELITE_EXPERTS.map((expert, index) => (
            <motion.div
              key={expert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-slate-50 dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-700 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300"
            >
              {/* Match Score Badge */}
              <div className="absolute top-4 right-4 z-20 bg-white dark:bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-green-500/30 shadow-lg flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {expert.matchScore}% Match
                </span>
              </div>

              {/* Video/Image Container */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={expert.image}
                  alt={expert.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform border border-white/30">
                    <Play className="w-6 h-6 text-white fill-current ml-1" />
                  </div>
                </div>

                {/* Name & Role Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <h3 className="text-2xl font-bold mb-1">{expert.name}</h3>
                  <p className="text-slate-300 font-medium flex items-center gap-2">
                    {expert.role}
                    <ShieldCheck className="w-4 h-4 text-blue-400" />
                  </p>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6">
                {/* Impact Statement */}
                <div className="mb-6">
                  <p className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold mb-2">
                    Signature Impact
                  </p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    &quot;{expert.impact}&quot;
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {expert.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-xs font-medium text-slate-600 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <button className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-bold hover:from-purple-700 hover:to-blue-700 transition-all shadow-md shadow-purple-500/20 flex items-center justify-center gap-2 group">
                    <Zap className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    Hire for Audit - $200
                  </button>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <button className="py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-2 text-sm">
                      <Calendar className="w-4 h-4" />
                      Intro
                    </button>
                    <button className="py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-2 text-sm">
                      <FileText className="w-4 h-4" />
                      Ledger
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
