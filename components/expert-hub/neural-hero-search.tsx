"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Sparkles, ArrowRight, BrainCircuit, Loader2 } from "lucide-react";

const PLACEHOLDERS = [
  "Find a Fractional CFO to audit my P&L...",
  "Match me with a Tech Lead for a 3-month MVP...",
  "Find a Sales Expert to train my BKK1 team...",
  "Looking for a Supply Chain Director to optimize logistics...",
];

const MATCHING_LOGIC = [
  "Identifying Experts with Retail Scaling experience...",
  "Filtering for candidates with ABA Bank integration skills...",
  "Prioritizing experts with 5+ years in Phnom Penh market...",
  "Analyzing impact ledgers for verified ROI...",
];

export function NeuralHeroSearch() {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [logicIndex, setLogicIndex] = useState(0);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    if (!inputValue.trim()) return;
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
    }, 2000);
  };

  useEffect(() => {
    if (isTyping) return;
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isTyping]);

  useEffect(() => {
    if (inputValue.length > 3) {
      const interval = setInterval(() => {
        setLogicIndex((prev) => (prev + 1) % MATCHING_LOGIC.length);
      }, 2500);
      return () => clearInterval(interval);
    }
  }, [inputValue]);

  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-purple-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-white/5 border border-purple-200 dark:border-white/10 backdrop-blur-md mb-6"
          >
            <Sparkles className="w-4 h-4 text-purple-500" />
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
              AI-Powered Intent Matching
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white mb-6 tracking-tight"
          >
            Find the <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500">Freelance Expert</span> <br />
            for your Mission.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
          >
            Stop searching for keywords. Start matching with intent. Our AI understands your business context to find the top 1% of talent.
          </motion.p>
        </div>

        {/* Neural Search Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-3xl mx-auto relative"
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl opacity-20 group-hover:opacity-40 blur transition duration-500" />
            <div className="relative flex items-center bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-2">
              <div className="pl-4 pr-2 text-slate-400">
                <Search className="w-6 h-6" />
              </div>
              <input
                type="text"
                className="flex-1 bg-transparent border-none focus:ring-0 text-lg text-slate-900 dark:text-white placeholder-slate-400 h-14 outline-none pr-14"
                placeholder={isTyping ? "" : PLACEHOLDERS[placeholderIndex]}
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  setIsTyping(e.target.value.length > 0);
                }}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
              <button 
                onClick={handleSearch}
                disabled={isSearching}
                className="absolute right-4 p-3 rounded-xl bg-purple-600 dark:bg-purple-500 text-white hover:bg-purple-700 dark:hover:bg-purple-400 transition-all duration-300 shadow-lg shadow-purple-500/20 flex items-center justify-center group"
                aria-label="Search"
              >
                {isSearching ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <ArrowRight className="h-5 w-5 transform transition-transform group-hover:translate-x-1" />
                )}
              </button>
            </div>
          </div>

          {/* Matching Logic Animation */}
          <div className="h-8 mt-4 flex justify-center">
            <AnimatePresence mode="wait">
              {inputValue.length > 3 && (
                <motion.div
                  key="matching-logic"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center justify-center gap-3 text-sm text-slate-500 dark:text-slate-400"
                >
                  <BrainCircuit className="w-4 h-4 text-purple-500 animate-pulse" />
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={logicIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      {MATCHING_LOGIC[logicIndex]}
                    </motion.span>
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
