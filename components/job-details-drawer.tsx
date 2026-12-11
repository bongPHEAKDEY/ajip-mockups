"use client";

import * as React from "react";
import Image from "next/image";
import { X, MapPin, Clock, DollarSign, Bookmark, Share2, Briefcase, Building2, Users, Sparkles, ArrowRight, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Job {
  id: number | string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  tags: string[];
  logo: string;
  postedAt: string;
  featured: boolean;
  aiReasoning?: string;
  isHiddenGem?: boolean;
  source?: string;
}

interface JobDetailsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  job: Job | null;
}

export function JobDetailsDrawer({ isOpen, onClose, job }: JobDetailsDrawerProps) {
  // Handle escape key
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden"; // Prevent scrolling when drawer is open
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const [isApplying, setIsApplying] = React.useState(false);
  const [hasApplied, setHasApplied] = React.useState(false);

  // Reset state when job changes
  React.useEffect(() => {
    setHasApplied(false);
    setIsApplying(false);
  }, [job]);

  const handleApply = () => {
    setIsApplying(true);
    // Simulate API call
    setTimeout(() => {
      setIsApplying(false);
      setHasApplied(true);
    }, 1500);
  };

  if (!job) return null;

  const jobId = `8${String(job.id).padStart(9, "0")}`;
  const titleLower = job.title.toLowerCase();
  const jobFunction = titleLower.includes("design") 
    ? "Design" 
    : titleLower.includes("data") 
      ? "Data Science" 
      : titleLower.includes("product")
        ? "Product"
        : titleLower.includes("marketing") || titleLower.includes("content")
          ? "Marketing"
          : titleLower.includes("financial") || titleLower.includes("analyst") && !titleLower.includes("cyber")
            ? "Finance"
            : titleLower.includes("nurse") || titleLower.includes("medical")
              ? "Healthcare"
              : titleLower.includes("civil") || titleLower.includes("engineer") && !titleLower.includes("software") && !titleLower.includes("frontend") && !titleLower.includes("backend") && !titleLower.includes("full stack") && !titleLower.includes("devops")
                ? "Engineering"
                : titleLower.includes("sales") || titleLower.includes("representative")
                  ? "Sales"
                  : titleLower.includes("hr") || titleLower.includes("human resources")
                    ? "Human Resources"
                    : titleLower.includes("supply chain") || titleLower.includes("logistics")
                      ? "Operations"
                      : titleLower.includes("cybersecurity") || titleLower.includes("security")
                        ? "Security"
                        : "Software Engineering";

  // Mock data for company summary and open jobs
  const companySummary = `At ${job.company}, we are pioneering the future of technology. Founded with a vision to transform the industry, we have grown into a global team of passionate innovators. We value creativity, collaboration, and a relentless drive for excellence. Join us in building solutions that impact millions of users worldwide.`;

  const openJobs = [
    { id: 101, title: "Senior Product Designer", location: job.location, type: "Full-time" },
    { id: 102, title: "Backend Engineer", location: "Remote", type: "Full-time" },
    { id: 103, title: "Product Manager", location: job.location, type: "Contract" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div key="drawer-container" className="fixed inset-0 z-[60] flex justify-end">
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative w-full md:w-[70%] lg:w-[60%] max-w-none bg-white dark:bg-slate-950 shadow-2xl border-l border-slate-200 dark:border-slate-800 overflow-y-auto z-[70]"
          >
            {/* Header / Actions */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <button className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  <Bookmark className="h-5 w-5" />
                </button>
                <button className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content */}
            <div className="px-6 md:px-12 pb-12 pt-4">
              {/* Job Header */}
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="relative h-12 w-12 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 shrink-0 flex items-center justify-center text-slate-400 dark:text-slate-500">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <span className="text-lg font-medium text-slate-900 dark:text-white">{job.company}</span>
                  <span className="text-slate-300 dark:text-slate-700">•</span>
                  <span className="text-slate-500 text-sm">ID: {jobId}</span>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white leading-[1.1] tracking-tight mb-6">
                  {job.title}
                </h2>
                
                <div className="flex flex-wrap items-center gap-3 text-slate-500 mb-6">
                  {job.featured && !job.isHiddenGem && (
                    <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                      Featured
                    </span>
                  )}
                  {job.isHiddenGem && (
                    <span className="bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                      <Sparkles className="h-4 w-4" /> Hidden Gem
                    </span>
                  )}
                  <span className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full text-sm font-medium text-slate-700 dark:text-slate-300">
                    {jobFunction}
                  </span>
                  <span className="text-sm">Posted {job.postedAt}</span>
                </div>

                {job.aiReasoning && (
                  <div className="p-4 bg-purple-50 dark:bg-purple-900/10 rounded-2xl border border-purple-100 dark:border-purple-800/30 mb-8">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-xl shrink-0">
                        <Sparkles className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-purple-900 dark:text-purple-300 mb-1">Why this is a match</h4>
                        <p className="text-sm text-purple-800 dark:text-purple-200/80 leading-relaxed">
                          {job.aiReasoning}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Key Details */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-12 py-8 border-y border-slate-200 dark:border-slate-800 mb-10">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-widest mb-1.5 font-semibold">Location</p>
                  <p className="text-base font-medium text-slate-900 dark:text-white">{job.location}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-widest mb-1.5 font-semibold">Job Type</p>
                  <p className="text-base font-medium text-slate-900 dark:text-white">{job.type}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-widest mb-1.5 font-semibold">Salary</p>
                  <p className="text-base font-medium text-slate-900 dark:text-white">{job.salary}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-widest mb-1.5 font-semibold">Experience</p>
                  <p className="text-base font-medium text-slate-900 dark:text-white">3-5 Years</p>
                </div>
              </div>

              {/* Apply Button */}
              <div className="mb-12">
                <button 
                  onClick={handleApply}
                  disabled={isApplying || hasApplied}
                  className={`w-full font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 group ${
                    hasApplied 
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                      : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 disabled:opacity-70'
                  }`}
                >
                  {isApplying ? (
                    <span className="flex items-center gap-2">
                      <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Analyzing Profile & Applying...
                    </span>
                  ) : hasApplied ? (
                    <span className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5" />
                      Application Sent Successfully!
                    </span>
                  ) : (
                    <>
                      <span className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-purple-400 dark:text-purple-600" />
                        One-Click Apply with AI Profile
                      </span>
                      <span className="transform transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                    </>
                  )}
                </button>
                <p className="text-center text-xs text-slate-500 mt-3 font-medium">
                  {hasApplied 
                    ? "Your AI-tailored application has been sent to the hiring team." 
                    : "Your profile will be pre-filled and tailored for this role."}
                </p>
              </div>

              {/* Description */}
              <div className="space-y-10">
                <section>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-widest mb-4">About the role</h3>
                  <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                    <p>
                      We are looking for a talented {job.title} to join our growing team at {job.company}. 
                      In this role, you will be responsible for building and maintaining high-quality products 
                      that serve millions of users worldwide.
                    </p>
                    <p>
                      You will work closely with cross-functional teams including product managers, designers, 
                      and other engineers to deliver exceptional user experiences.
                    </p>
                  </div>
                </section>

                <section>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-widest mb-4">Required Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-sm px-4 py-1.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </section>

                <section>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-widest mb-4">What we offer</h3>
                  <ul className="space-y-3 text-slate-600 dark:text-slate-400 list-none pl-0 font-light">
                    <li className="flex items-start gap-3">
                      <span className="text-slate-300 dark:text-slate-700 mt-1">•</span>
                      <span>Competitive salary ({job.salary}) and equity package</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-slate-300 dark:text-slate-700 mt-1">•</span>
                      <span>Comprehensive health, dental, and vision insurance</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-slate-300 dark:text-slate-700 mt-1">•</span>
                      <span>Flexible working hours and remote-first culture</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-slate-300 dark:text-slate-700 mt-1">•</span>
                      <span>Generous learning and development budget</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-slate-300 dark:text-slate-700 mt-1">•</span>
                      <span>Unlimited PTO policy</span>
                    </li>
                  </ul>
                </section>

                <div className="my-12 border-t border-slate-200 dark:border-slate-800" />

                {/* Company Summary */}
                <section>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-widest">About {job.company}</h3>
                    <a href="#" className="text-xs font-medium text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1">
                      Visit Website <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="relative h-16 w-16 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 shrink-0 flex items-center justify-center text-slate-400 dark:text-slate-500">
                       <Building2 className="h-8 w-8" />
                    </div>
                    <div>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-light text-sm">
                        {companySummary}
                      </p>
                      <div className="flex gap-6 mt-4">
                        <div>
                          <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-0.5">Founded</p>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">2015</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-0.5">Employees</p>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">500-1000</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-0.5">Industry</p>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">Technology</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Open Jobs */}
                <section>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-widest mb-6">Open Positions at {job.company}</h3>
                  <div className="grid gap-4">
                    {openJobs.map((openJob) => (
                      <div key={openJob.id} className="group flex items-center justify-between p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-purple-200 dark:hover:border-purple-900/30 hover:bg-purple-50/50 dark:hover:bg-purple-900/10 transition-all cursor-pointer">
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-white group-hover:text-purple-700 dark:group-hover:text-purple-400 transition-colors">{openJob.title}</h4>
                          <p className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                            <span>{openJob.location}</span>
                            <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                            <span>{openJob.type}</span>
                          </p>
                        </div>
                        <div className="h-8 w-8 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 group-hover:border-purple-200 dark:group-hover:border-purple-800 transition-all">
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
