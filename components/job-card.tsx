"use client";

// @AI-DIRECTIVE: DO NOT modify the design, layout, or styling of this JobCard component 
// unless the user EXPLICITLY requests a redesign or refactor of the "find jobs" UI.
// Keep this current version exactly as it is.

import { Bookmark, MapPin, Clock, DollarSign, Building2, Share2, ArrowRight, Sparkles } from "lucide-react";

interface JobProps {
  job: {
    id: string | number;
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
    fitScore?: number;
  };
  onClick?: () => void;
}

export function JobCard({ job, onClick }: JobProps) {
  // Generate a 10-digit Job ID with prefix 8
  const jobId = `8${String(job.id).padStart(9, "0")}`;
  
  // Derive a mock job function based on the title or use a default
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

  return (
    <div
      onClick={onClick}
      className={`cursor-pointer group relative bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-3xl p-5 border transition-all duration-500 hover:border-purple-900 dark:hover:border-purple-900 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:-translate-y-1 flex flex-col h-full ${job.featured ? "border-purple-900/20 dark:border-purple-500/30 shadow-[0_8px_30px_rgba(88,28,135,0.06)] dark:shadow-[0_8px_30px_rgba(88,28,135,0.1)]" : "border-white/20 dark:border-slate-800/50 shadow-[0_8px_30px_rgb(0,0,0,0.02)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.05)]"}`}
    >
      {job.featured && !job.isHiddenGem && (
        <div className="absolute -top-3 left-8 bg-purple-900 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md">
          Featured
        </div>
      )}
      {job.isHiddenGem && (
        <div className="absolute -top-3 left-8 bg-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md flex items-center gap-1">
          <Sparkles className="h-3 w-3" /> Hidden Gem
        </div>
      )}
      {job.fitScore !== undefined && (
        <div className="absolute -top-3 right-8 bg-green-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md flex items-center gap-1">
          {job.fitScore}% Fit
        </div>
      )}

      {/* Header: Logo + Company -> Title -> ID & Function */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2 text-slate-500 dark:text-slate-400">
          <Building2 className="h-3.5 w-3.5" />
          <span className="text-xs font-semibold uppercase tracking-wide">{job.company}</span>
        </div>
        <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 leading-tight group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors mb-1.5">
          {job.title}
        </h3>
        <p className="text-slate-400 dark:text-slate-500 text-[10px] font-medium flex items-center gap-1.5">
          <span>ID: {jobId}</span>
          <span className="w-0.5 h-0.5 rounded-full bg-slate-300 dark:bg-slate-600"></span>
          <span>{jobFunction}</span>
          {job.source && (
            <>
              <span className="w-0.5 h-0.5 rounded-full bg-slate-300 dark:bg-slate-600"></span>
              <span className="text-blue-500 dark:text-blue-400 font-semibold">{job.source}</span>
            </>
          )}
        </p>
      </div>

      {/* Body: Metadata + Tags */}
      <div className="space-y-3 mb-4">
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 font-medium">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{job.type}</span>
          </div>
          <div className="flex items-center gap-1 text-slate-700 dark:text-slate-300">
            <DollarSign className="h-3 w-3" />
            <span>{job.salary}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {job.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-medium px-2 py-1 rounded border border-slate-100 dark:border-slate-700/50"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {job.aiReasoning && (
        <div className="mb-4 p-3 bg-purple-50 dark:bg-purple-900/10 rounded-xl border border-purple-100 dark:border-purple-800/30">
          <div className="flex items-start gap-2">
            <Sparkles className="h-4 w-4 text-purple-500 mt-0.5 shrink-0" />
            <p className="text-xs text-purple-900 dark:text-purple-200 leading-relaxed">
              {job.aiReasoning}
            </p>
          </div>
        </div>
      )}

      {/* Footer: Dynamic Content */}
      <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-100 dark:border-slate-800 h-10">
        {/* Left Side: Posted Date (Normal) vs Icons (Hover) */}
        <div className="relative h-full flex items-center">
          <span className="text-[10px] font-medium text-slate-400 whitespace-nowrap transition-all duration-300 opacity-100 group-hover:opacity-0 group-hover:-translate-y-2">
            Posted {job.postedAt}
          </span>
          <div className="flex items-center gap-2 absolute left-0 transition-all duration-300 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0">
            <button className="text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full" aria-label="Bookmark">
              <Bookmark className="h-3.5 w-3.5" />
            </button>
            <button className="text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full" aria-label="Share">
              <Share2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
        
        {/* Right Side: Apply -> (Normal) vs Apply Now (Hover) */}
        <div className="relative h-full flex items-center justify-end w-24">
          <span className="text-xs font-bold text-slate-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors flex items-center gap-1 absolute right-0 transition-all duration-300 opacity-100 group-hover:opacity-0 group-hover:translate-x-2">
            Apply <ArrowRight className="h-3 w-3" />
          </span>
          <button className="text-xs font-bold text-white bg-purple-600 hover:bg-purple-700 px-3 py-1.5 rounded-full shadow-md shadow-purple-600/20 transition-all duration-300 absolute right-0 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0">
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
}
