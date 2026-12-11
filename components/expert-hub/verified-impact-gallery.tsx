"use client";

import { motion, AnimatePresence } from "motion/react";
import { Play, Star, ShieldCheck, Lock, Search, ArrowRight, X, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const experts = [
  {
    id: 1,
    name: "Sophea Chen",
    role: "Fractional CFO",
    impact: "+20% Profit Margin",
    company: "Smart Axiata Alumni",
    image: "https://picsum.photos/seed/sophea/400/500",
    video: true,
    verified: true,
    services: ["Financial Audit", "Cash Flow Optimization", "Fundraising Strategy"],
    bio: "Sophea is a seasoned financial strategist with over 15 years of experience in the telecommunications and fintech sectors. She specializes in restructuring distressed assets and optimizing cash flow for high-growth startups.",
    fullCaseStudy: "Led a comprehensive financial restructuring for a mid-sized logistics firm, resulting in a 20% increase in net profit margin within 12 months. Implemented automated reconciliation tools and renegotiated key vendor contracts.",
  },
  {
    id: 2,
    name: "David Kim",
    role: "Growth Marketing Lead",
    impact: "3x ROAS in 30 Days",
    company: "Ex-Grab",
    image: "https://picsum.photos/seed/david/400/500",
    video: true,
    verified: true,
    services: ["Paid Ads", "Go-to-Market Strategy", "User Acquisition"],
    bio: "David is a growth hacker at heart, formerly leading user acquisition at Grab. He excels at rapid experimentation and scaling paid channels for consumer apps.",
    fullCaseStudy: "Designed and executed a localized go-to-market campaign for a new delivery app, achieving a 3x Return on Ad Spend (ROAS) in the first 30 days. Optimized creative assets and targeting parameters daily.",
  },
  {
    id: 3,
    name: "Hidden Profile",
    role: "Supply Chain Director",
    impact: "Reduced Waste by 40%",
    company: "Current FMCG Leader",
    image: "https://picsum.photos/seed/hidden/400/500",
    video: false,
    verified: true,
    cloaked: true,
    services: ["Logistics Optimization", "Vendor Management", "Inventory Control"],
    bio: "A high-level executive currently managing supply chains for a top FMCG brand. Expert in lean manufacturing and sustainable sourcing.",
    fullCaseStudy: "Overhauled the inventory management system for a major beverage distributor, reducing waste by 40% and improving stock turnover rates by 25%.",
  },
  {
    id: 4,
    name: "Vanna Ly",
    role: "HR & Culture Architect",
    impact: "0% Turnover in 2024",
    company: "Tech Startup Founder",
    image: "https://picsum.photos/seed/vanna/400/500",
    video: true,
    verified: true,
    services: ["Talent Acquisition", "Culture Building", "Performance Management"],
    bio: "Vanna is a people-first leader who builds high-performance cultures. She has successfully scaled teams from 10 to 100+ employees while maintaining high engagement scores.",
    fullCaseStudy: "Implemented a 'Culture-First' hiring and onboarding framework for a rapid-growth tech startup, resulting in 0% voluntary turnover in 2024 and a 95% employee satisfaction score.",
  },
];

export function VerifiedImpactGallery() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedExpert, setSelectedExpert] = useState<typeof experts[0] | null>(null);

  const filteredExperts = experts.filter((expert) =>
    expert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    expert.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    expert.impact.toLowerCase().includes(searchQuery.toLowerCase()) ||
    expert.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    expert.services.some((service) => service.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950 relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="w-full md:w-2/3">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-4">
              Verified Impact Gallery
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl mb-8">
              Stop reading resumes. Start watching results. Every expert here has a signed case study from a Cambodian CEO.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-md group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400 group-focus-within:text-purple-500 transition-colors" />
              </div>
              <input
                type="text"
                className="block w-full pl-11 pr-4 py-4 border border-slate-200 dark:border-slate-700 rounded-2xl leading-5 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 sm:text-sm shadow-lg shadow-slate-200/50 dark:shadow-none transition-all"
                placeholder="Search by role, impact, or company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <button className="hidden md:flex items-center gap-2 text-purple-600 dark:text-purple-400 font-bold hover:underline whitespace-nowrap mb-2">
            View All 42 Experts <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredExperts.map((expert) => (
            <motion.div
              key={expert.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedExpert(expert)}
              className="group relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-xl border border-slate-100 dark:border-white/5 cursor-pointer"
            >
              {/* Image/Video Area */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={expert.image}
                  alt={expert.name}
                  fill
                  className={`object-cover transition-transform duration-700 group-hover:scale-110 ${expert.cloaked ? 'blur-xl scale-110' : ''}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
                
                {expert.cloaked ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
                    <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mb-4 border border-white/20">
                      <Lock className="w-8 h-8" />
                    </div>
                    <h3 className="font-bold text-xl mb-2">Cloaked Profile</h3>
                    <p className="text-sm text-slate-300">High-level leader currently employed. Request 1:1 intro to reveal.</p>
                  </div>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 text-white fill-current ml-1" />
                    </div>
                  </div>
                )}

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {expert.verified && (
                    <div className="bg-green-500/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                      <ShieldCheck className="w-3 h-3" /> Verified Impact
                    </div>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-xl font-bold">{expert.name}</h3>
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                </div>
                <p className="text-slate-300 text-sm font-medium mb-3">{expert.role}</p>
                
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10 mb-3">
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Signature Win</p>
                  <p className="font-bold text-green-400">{expert.impact}</p>
                  <p className="text-xs text-slate-400 mt-1">at {expert.company}</p>
                </div>

                {/* Services Tags */}
                <div className="flex flex-wrap gap-1">
                  {expert.services && expert.services.slice(0, 2).map((service, idx) => (
                    <span key={idx} className="text-[10px] bg-slate-800/50 text-slate-300 px-2 py-1 rounded-md border border-white/5">
                      {service}
                    </span>
                  ))}
                  {expert.services && expert.services.length > 2 && (
                    <span className="text-[10px] bg-slate-800/50 text-slate-300 px-2 py-1 rounded-md border border-white/5">
                      +{expert.services.length - 2}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
          
          {filteredExperts.length === 0 && (
             <div className="col-span-full text-center py-20">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 mb-4">
                    <Search className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No experts found</h3>
                <p className="text-slate-500 dark:text-slate-400">
                    Try adjusting your search terms or view all experts.
                </p>
                <button 
                    onClick={() => setSearchQuery("")}
                    className="mt-6 text-purple-600 dark:text-purple-400 font-bold hover:underline"
                >
                    Clear Search
                </button>
             </div>
          )}
        </div>
      </div>

      {/* Expert Detail Drawer */}
      <AnimatePresence>
        {selectedExpert && (
          <motion.div key="drawer-container" className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedExpert(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            
            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full md:w-[600px] bg-white dark:bg-slate-900 shadow-2xl overflow-y-auto border-l border-slate-200 dark:border-slate-800"
            >
              <div className="relative h-full flex flex-col">
                {/* Close Button */}
                <button 
                  onClick={() => setSelectedExpert(null)}
                  className="absolute top-4 right-4 z-10 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* Hero Image */}
                <div className="relative h-80 shrink-0">
                  <Image
                    src={selectedExpert.image}
                    alt={selectedExpert.name}
                    fill
                    className={`object-cover ${selectedExpert.cloaked ? 'blur-xl scale-110' : ''}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      {selectedExpert.verified && (
                        <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3" /> Verified
                        </span>
                      )}
                      {selectedExpert.cloaked && (
                         <span className="bg-slate-700 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                          <Lock className="w-3 h-3" /> Cloaked
                        </span>
                      )}
                    </div>
                    <h2 className="text-4xl font-black mb-1">{selectedExpert.name}</h2>
                    <p className="text-xl text-slate-300">{selectedExpert.role}</p>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-8 space-y-8 flex-1">
                  {/* Impact Stat */}
                  <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-100 dark:border-purple-800/50 rounded-2xl p-6 flex items-start gap-4">
                    <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-xl text-purple-600 dark:text-purple-400">
                      <Star className="w-8 h-8 fill-current" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-purple-900 dark:text-purple-200 uppercase tracking-wider mb-1">Signature Win</h4>
                      <p className="text-2xl font-black text-slate-900 dark:text-white">{selectedExpert.impact}</p>
                      <p className="text-slate-600 dark:text-slate-400">at {selectedExpert.company}</p>
                    </div>
                  </div>

                  {/* Bio */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">About the Expert</h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {selectedExpert.bio || "No bio available."}
                    </p>
                  </div>

                  {/* Case Study */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Case Study Details</h3>
                    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-100 dark:border-slate-700">
                      <p className="text-slate-600 dark:text-slate-300 italic">
                        &quot;{selectedExpert.fullCaseStudy || "Detailed case study available upon request."}&quot;
                      </p>
                    </div>
                  </div>

                  {/* Services */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Specialized Services</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedExpert.services?.map((service, idx) => (
                        <div key={idx} className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-sm text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          {service}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="p-8 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 sticky bottom-0 backdrop-blur-lg">
                  <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-purple-500/25 transition-all flex items-center justify-center gap-2">
                    {selectedExpert.cloaked ? "Request Intro to Reveal" : "Book a Discovery Call"}
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
