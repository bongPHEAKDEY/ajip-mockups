"use client";

import { ArrowRight, ChevronDown, ChevronUp, MapPin, Briefcase, Wand2, Loader2 } from "lucide-react";
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Job } from "@/app/page";

interface SearchFilterProps {
  jobs: Job[];
  onFilteredJobs: (jobs: Job[]) => void;
}

export function SearchFilter({ jobs, onFilteredJobs }: SearchFilterProps) {
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // AI states
  const [aiData, setAiData] = useState<{ keywords: string[], suggestions: string[] } | null>(null);

  const [isSearching, setIsSearching] = useState(false);

  // Filter states
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");
  const [jobFunction, setJobFunction] = useState("");
  const [industry, setIndustry] = useState("");
  const [salary, setSalary] = useState("");
  const [requiredSkills, setRequiredSkills] = useState("");

  useEffect(() => {
    if (query.length < 3) {
      setAiData(null);
      return;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(async () => {
      try {
        const response = await fetch("/api/jobs/ai-suggestions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ query }),
          signal: controller.signal,
        });

        if (!response.ok) {
          if (response.status === 429) {
            setAiData({ keywords: [], suggestions: [] });
          }
          return;
        }

        const data = await response.json();
        setAiData({
          keywords: Array.isArray(data.keywords) ? data.keywords : [],
          suggestions: Array.isArray(data.suggestions) ? data.suggestions : [],
        });
      } catch (e: unknown) {
        if (e instanceof Error && e.name === "AbortError") {
          return;
        }
        console.error("AI Search error", e);
      }
    }, 600);

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [query]);

  const handleSearch = useCallback(async () => {
    setIsSearching(true);

    const fallbackSearch = () => {
      const scoredJobs = jobs.map(job => {
        let score = 0;
        const searchString = `${job.title} ${job.company} ${job.location} ${job.type} ${(job.tags || []).join(" ")}`.toLowerCase();
        
        if (!query) return { job, score: 1 };

        if (aiData && aiData.keywords.length > 0) {
          aiData.keywords.forEach(kw => {
            if (searchString.includes(kw.toLowerCase())) score += 1;
          });
          if (searchString.includes(query.toLowerCase())) score += 5;
        } else {
          const stopWords = ["in", "at", "for", "with", "a", "an", "the", "and", "or"];
          const searchTerms = query.toLowerCase().split(/\s+/).filter(term => term.length > 1 && !stopWords.includes(term));
          
          if (searchTerms.length === 0 || searchTerms.every(term => searchString.includes(term))) {
            score += 1;
          }
        }

        const matchesLocation = !location || job.location.toLowerCase().includes(location.toLowerCase());
        const matchesType = !jobType || job.type.toLowerCase().includes(jobType.toLowerCase());
        const matchesSalary = !salary || job.salary.toLowerCase().includes(salary.toLowerCase());
        const matchesSkills = !requiredSkills || (job.tags || []).some(tag => tag.toLowerCase().includes(requiredSkills.toLowerCase()));
        
        if (!matchesLocation || !matchesType || !matchesSalary || !matchesSkills) score = -1;

        return { job, score };
      });

      const filteredMocks = scoredJobs.filter(sj => sj.score > 0).sort((a, b) => b.score - a.score).map(sj => sj.job);
      onFilteredJobs(filteredMocks);
    };

    try {
      const jobsData = jobs.map(j => ({
        id: String(j.id),
        title: j.title,
        company: j.company,
        location: j.location,
        type: j.type,
        tags: j.tags,
        salary: j.salary
      }));

      const response = await fetch("/api/jobs/ai-match", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query,
          location,
          jobType,
          jobFunction,
          industry,
          salary,
          requiredSkills,
          jobs: jobsData,
        }),
      });

      if (!response.ok) {
        fallbackSearch();
        return;
      }

      const data = await response.json();
      const matches: { id: string | number; fitScore: number; aiReasoning: string }[] =
        Array.isArray(data.matches) ? data.matches : [];

      const matchedJobs = matches
        .map(match => {
          const originalJob = jobs.find(j => String(j.id) === String(match.id));
          if (originalJob) {
            return {
              ...originalJob,
              fitScore: match.fitScore,
              aiReasoning: match.aiReasoning
            };
          }
          return null;
        })
        .filter(Boolean) as Job[];

      matchedJobs.sort((a, b) => (b.fitScore || 0) - (a.fitScore || 0));
      onFilteredJobs(matchedJobs);
    } catch (e) {
      console.error("AI Search error", e);
      fallbackSearch();
    } finally {
      setIsSearching(false);
    }
  }, [query, location, jobType, jobFunction, industry, salary, requiredSkills, jobs, aiData, onFilteredJobs]);

  const displaySuggestions = aiData?.suggestions?.length 
    ? aiData.suggestions 
    : (query.length > 1 ? Array.from(new Set(
        jobs.flatMap(job => [job.title, job.company, ...(job.tags || [])])
          .filter(item => item.toLowerCase().includes(query.toLowerCase()))
      )).slice(0, 5) : []);

  const suggestions = [
    "React developer in Phnom Penh",
    "Remote marketing roles",
    "Entry level accounting",
    "Graphic designer",
  ];

  return (
    <div className="w-full max-w-4xl mx-auto relative">
      {/* Ambient background glows for glassmorphism depth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-purple-500/20 blur-[100px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-blue-500/20 blur-[100px]" />
      </div>

      <div className="relative z-10 bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl rounded-3xl shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] border border-white/20 dark:border-white/10 p-2 transition-all duration-300">
        <div className="flex flex-col">
          <div className="flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center px-4 py-3 md:py-4 group bg-white/30 dark:bg-slate-800/30 rounded-2xl border border-white/20 dark:border-white/5 focus-within:bg-white/50 dark:focus-within:bg-slate-800/50 transition-colors relative">
              <Wand2 className="h-5 w-5 text-purple-500 dark:text-purple-400 shrink-0 mr-3" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                placeholder="Try 'I want a remote react job paying well'..."
                className="w-full bg-transparent border-none focus:ring-0 text-slate-900 dark:text-white placeholder:text-slate-500/80 text-base outline-none font-medium pr-10"
              />
              <button 
                onClick={handleSearch}
                disabled={isSearching}
                className="absolute right-2 p-2 rounded-xl bg-purple-600 dark:bg-purple-500 text-white hover:bg-purple-700 dark:hover:bg-purple-400 transition-all duration-300 shadow-lg shadow-purple-500/20 flex items-center justify-center group disabled:opacity-70 disabled:cursor-not-allowed"
                aria-label="Search"
              >
                {isSearching ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <ArrowRight className="h-4 w-4 transform transition-transform group-hover:translate-x-1" />
                )}
              </button>

              {showSuggestions && displaySuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50">
                  {displaySuggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      className="w-full text-left px-4 py-3 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors flex items-center gap-2"
                      onClick={() => {
                        setQuery(suggestion);
                        setShowSuggestions(false);
                        // Small timeout to ensure state updates and blur doesn't override
                        setTimeout(() => {
                          inputRef.current?.focus();
                        }, 0);
                      }}
                    >
                      <Wand2 className="h-3 w-3 text-purple-500 opacity-50" />
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`h-full px-4 rounded-2xl transition-all duration-200 flex items-center gap-2 font-medium text-sm border border-white/20 dark:border-white/10 ${
                  showFilters 
                    ? 'bg-purple-500/10 text-purple-600 dark:text-purple-300' 
                    : 'bg-white/30 dark:bg-slate-800/30 text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-800/50'
                }`}
              >
                <span className="hidden sm:inline">Filters</span>
                {showFilters ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="pt-4 pb-2 px-2 mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  
                  {/* Location Filter */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500/80 dark:text-slate-400/80 uppercase tracking-widest flex items-center gap-1.5 pl-1">
                      <MapPin className="h-3 w-3" /> Location
                    </label>
                    <div className="relative">
                      <select 
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full appearance-none bg-white/30 dark:bg-slate-800/30 border border-white/20 dark:border-white/10 rounded-xl px-3 py-2.5 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all hover:bg-white/40 dark:hover:bg-slate-800/40"
                      >
                        <option value="" className="bg-white dark:bg-slate-900">Anywhere in Cambodia</option>
                        <option value="Phnom Penh" className="bg-white dark:bg-slate-900">Phnom Penh</option>
                        <option value="Siem Reap" className="bg-white dark:bg-slate-900">Siem Reap</option>
                        <option value="Sihanoukville" className="bg-white dark:bg-slate-900">Sihanoukville</option>
                        <option value="Remote" className="bg-white dark:bg-slate-900">Remote</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-3 w-3 text-slate-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Job Type Filter */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500/80 dark:text-slate-400/80 uppercase tracking-widest flex items-center gap-1.5 pl-1">
                      <Briefcase className="h-3 w-3" /> Job Type
                    </label>
                    <div className="relative">
                      <select 
                        value={jobType}
                        onChange={(e) => setJobType(e.target.value)}
                        className="w-full appearance-none bg-white/30 dark:bg-slate-800/30 border border-white/20 dark:border-white/10 rounded-xl px-3 py-2.5 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all hover:bg-white/40 dark:hover:bg-slate-800/40"
                      >
                        <option value="" className="bg-white dark:bg-slate-900">Any Type</option>
                        <option value="Full-time" className="bg-white dark:bg-slate-900">Full-time</option>
                        <option value="Contract" className="bg-white dark:bg-slate-900">Contract</option>
                        <option value="Part-time" className="bg-white dark:bg-slate-900">Part-time</option>
                        <option value="Freelance" className="bg-white dark:bg-slate-900">Freelance</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-3 w-3 text-slate-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Job Function Filter */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500/80 dark:text-slate-400/80 uppercase tracking-widest flex items-center gap-1.5 pl-1">
                      <Briefcase className="h-3 w-3" /> Job Function
                    </label>
                    <input 
                      type="text"
                      value={jobFunction}
                      onChange={(e) => setJobFunction(e.target.value)}
                      placeholder="e.g. Engineering"
                      className="w-full bg-white/30 dark:bg-slate-800/30 border border-white/20 dark:border-white/10 rounded-xl px-3 py-2.5 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all hover:bg-white/40 dark:hover:bg-slate-800/40"
                    />
                  </div>

                  {/* Industry Filter */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500/80 dark:text-slate-400/80 uppercase tracking-widest flex items-center gap-1.5 pl-1">
                      <Briefcase className="h-3 w-3" /> Industry
                    </label>
                    <input 
                      type="text"
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      placeholder="e.g. Technology"
                      className="w-full bg-white/30 dark:bg-slate-800/30 border border-white/20 dark:border-white/10 rounded-xl px-3 py-2.5 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all hover:bg-white/40 dark:hover:bg-slate-800/40"
                    />
                  </div>

                  {/* Salary Filter */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500/80 dark:text-slate-400/80 uppercase tracking-widest flex items-center gap-1.5 pl-1">
                      <Briefcase className="h-3 w-3" /> Salary
                    </label>
                    <input 
                      type="text"
                      value={salary}
                      onChange={(e) => setSalary(e.target.value)}
                      placeholder="e.g. $100k"
                      className="w-full bg-white/30 dark:bg-slate-800/30 border border-white/20 dark:border-white/10 rounded-xl px-3 py-2.5 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all hover:bg-white/40 dark:hover:bg-slate-800/40"
                    />
                  </div>

                  {/* Required Skills Filter */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500/80 dark:text-slate-400/80 uppercase tracking-widest flex items-center gap-1.5 pl-1">
                      <Briefcase className="h-3 w-3" /> Required Skills
                    </label>
                    <input 
                      type="text"
                      value={requiredSkills}
                      onChange={(e) => setRequiredSkills(e.target.value)}
                      placeholder="e.g. React, TypeScript"
                      className="w-full bg-white/30 dark:bg-slate-800/30 border border-white/20 dark:border-white/10 rounded-xl px-3 py-2.5 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all hover:bg-white/40 dark:hover:bg-slate-800/40"
                    />
                  </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Try asking:</span>
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            onClick={() => {
              setQuery(suggestion);
            }}
            className="text-xs font-medium px-4 py-2 rounded-full bg-white/40 dark:bg-slate-800/40 border border-white/20 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-300 transition-colors backdrop-blur-sm"
          >
            &quot;{suggestion}&quot;
          </button>
        ))}
      </div>
    </div>
  );
}
