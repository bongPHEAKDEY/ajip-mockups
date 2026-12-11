"use client";

import { Search, Mic, Sparkles, ArrowRight, Loader2, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect, useRef } from "react";

const placeholders = [
  "I need someone to manage my social media...",
  "Find an expert to fix my accounting...",
  "Hire a developer for my new app...",
  "Looking for a fractional CMO...",
  "Help me scale my e-commerce store..."
];

const allSuggestions = [
  "I need a marketing expert to boost my sales",
  "Find someone to redesign my Shopify store",
  "Looking for a part-time CFO for financial modeling",
  "Hire a full-stack developer for an MVP",
  "Need an accountant for tax season",
  "Social media manager for Instagram and TikTok",
  "SEO specialist to improve Google rankings",
  "Copywriter for my new landing page",
  "Virtual assistant for data entry and scheduling",
  "Graphic designer for a new logo",
  "I need someone to manage my social media",
  "Find an expert to fix my accounting",
  "Hire a developer for my new app",
  "Looking for a fractional CMO",
  "Help me scale my e-commerce store",
  "ខ្ញុំត្រូវការអ្នកជំនាញទីផ្សារ",
  "ស្វែងរកអ្នករចនាគេហទំព័រ",
  "ត្រូវការគណនេយ្យករ",
  "អ្នកគ្រប់គ្រងបណ្តាញសង្គម"
];

const smartTags = [
  { label: "☕ Staff for my Cafe", color: "bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20" },
  { label: "📈 More Sales", color: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20" },
  { label: "📦 Inventory Help", color: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20" },
  { label: "🎓 Interns", color: "bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20" },
];

export function SMEHeroSection() {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [voiceLang, setVoiceLang] = useState<"en-US" | "km-KH">("en-US");
  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!query && !isListening) {
        setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [query, isListening]);

  const toggleVoiceLang = () => {
    setVoiceLang(prev => prev === "en-US" ? "km-KH" : "en-US");
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const handleVoiceClick = (e?: React.SyntheticEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    
    // Prevent rapid double-triggering (e.g., from both touch and click)
    const now = Date.now();
    if (recognitionRef.current && (now - (recognitionRef.current.lastTriggerTime || 0) < 500)) {
      console.log("Ignoring rapid trigger");
      return;
    }
    
    console.log("Voice button triggered, isListening:", isListening, "voiceLang:", voiceLang);
    
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.log("SpeechRecognition not supported");
      alert("Voice search is not supported in your browser.");
      return;
    }
    
    if (isListening && recognitionRef.current) {
      console.log("Stopping recognition");
      recognitionRef.current.stop();
      setIsListening(false);
      recognitionRef.current = null;
    } else {
      setQuery("");
      
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      (recognition as any).lastTriggerTime = now;
      
      // Try setting the language, fallback to en-US if it fails
      try {
        console.log("Setting language to:", voiceLang);
        recognition.lang = voiceLang;
        console.log("Language set to:", recognition.lang);
      } catch (e) {
        console.warn(`Language ${voiceLang} might not be supported, falling back to en-US`, e);
        recognition.lang = "en-US";
      }

      // Final safety check: if the browser still refuses the language, force en-US
      if (!recognition.lang || recognition.lang === "") {
        recognition.lang = "en-US";
      }

      recognition.onresult = (event: any) => {
        const currentTranscript = Array.from(event.results)
          .map((res: any) => res[0].transcript)
          .join('');
        setQuery(currentTranscript);
        setShowSuggestions(true);
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
        recognitionRef.current = null;
      };

      recognition.onend = () => {
        console.log("Recognition ended");
        setIsListening(false);
        recognitionRef.current = null;
      };
      
      try {
        console.log("Starting recognition with lang:", recognition.lang);
        recognition.start();
        recognitionRef.current = recognition;
        setIsListening(true);
      } catch (e) {
        console.error("Failed to start speech recognition", e);
        setIsListening(false);
        recognitionRef.current = null;
      }
    }
  };

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query.trim()) return;
    
    setIsSearching(true);
    setShowSuggestions(false);
    
    // Simulate AI matching process
    setTimeout(() => {
      setIsSearching(false);
      // In a real app, this would trigger a state update to show results
      // For now, we'll just scroll down to the talent feed
      window.scrollTo({ top: window.innerHeight * 0.8, behavior: 'smooth' });
    }, 2500);
  };

  const filteredSuggestions = query.trim()
    ? allSuggestions.filter(s => s.toLowerCase().includes(query.toLowerCase())).slice(0, 4)
    : allSuggestions.slice(0, 3);

  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden min-h-[80vh] flex flex-col justify-center">
      {/* Glassmorphic Background Elements */}
      <div className="absolute inset-0 bg-slate-50 dark:bg-slate-950 -z-20" />
      
      {/* Animated Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 dark:bg-purple-600/20 blur-[128px] rounded-full mix-blend-multiply dark:mix-blend-screen animate-pulse -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-400/20 dark:bg-yellow-500/10 blur-[128px] rounded-full mix-blend-multiply dark:mix-blend-screen animate-pulse delay-1000 -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/10 dark:bg-blue-500/10 blur-[128px] rounded-full -z-10" />
      
      <div className="container mx-auto max-w-4xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 backdrop-blur-md shadow-sm mb-8">
            <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <span className="text-sm font-medium text-slate-800 dark:text-slate-200">AI-Powered Talent Matching</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 dark:text-white mb-6 leading-[1.1] tracking-tight">
            The Remote Control for <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-400 dark:to-cyan-400">
              Your Business.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Don&apos;t write job descriptions. Just tell our AI what needs fixing, and we&apos;ll instantly match you with the perfect expert.
          </p>

          {/* Search Bar Container */}
          <div className="relative max-w-2xl mx-auto mb-10 z-50">
            <form 
              onSubmit={handleSearch}
              className={`relative flex items-center p-2 rounded-3xl transition-all duration-500 ${
                isSearching 
                  ? 'bg-white/80 dark:bg-slate-900/80 shadow-2xl scale-[1.02]' 
                  : 'bg-white/60 dark:bg-slate-900/40 hover:bg-white/80 dark:hover:bg-slate-900/60 shadow-xl hover:shadow-2xl'
              } backdrop-blur-xl border border-white/50 dark:border-white/10`}
            >
              <div className="pl-4 pr-2 text-purple-600 dark:text-purple-400">
                {isSearching ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  <Search className="w-6 h-6" />
                )}
              </div>
              
              <div className="relative flex-1 h-14 flex items-center overflow-hidden">
                <input 
                  ref={inputRef}
                  type="text" 
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setShowSuggestions(e.target.value.length > 0);
                  }}
                  onFocus={() => setShowSuggestions(query.length > 0)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  disabled={isSearching || isListening}
                  className="w-full h-full bg-transparent border-none outline-none text-slate-900 dark:text-white text-lg md:text-xl font-medium z-10 disabled:opacity-50"
                />
                
                {/* Animated Placeholder */}
                {!query && !isListening && !isSearching && (
                  <div className="absolute inset-0 flex items-center pointer-events-none">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={placeholderIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="text-slate-400 dark:text-slate-500 text-lg md:text-xl font-medium truncate"
                      >
                        {placeholders[placeholderIndex]}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                )}

                {/* Listening State */}
                {isListening && (
                  <div className="absolute inset-0 flex items-center pointer-events-none">
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-purple-600 dark:text-purple-400 text-lg md:text-xl font-medium flex items-center gap-2"
                    >
                      {voiceLang === "en-US" ? "Listening to your request..." : "កំពុងស្ដាប់សំណើរបស់អ្នក..."}
                      <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      >
                        |
                      </motion.span>
                    </motion.p>
                  </div>
                )}
              </div>

              {query && !isSearching && !isListening && (
                <button 
                  type="button"
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}

              <div className="flex items-center gap-2 pr-2">
                <button
                  type="button"
                  onClick={toggleVoiceLang}
                  disabled={isSearching}
                  className="px-2 py-1.5 text-xs font-bold rounded-xl bg-slate-100/50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300"
                  title="Toggle Voice Language (English / Khmer)"
                >
                  {voiceLang === "en-US" ? "EN" : "KM"}
                </button>

                <button 
                  type="button"
                  onClick={handleVoiceClick}
                  onTouchStart={handleVoiceClick}
                  className={`p-3 rounded-2xl transition-all duration-300 touch-manipulation ${
                    isListening 
                      ? 'bg-red-500/10 text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.3)]' 
                      : 'bg-slate-100/50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-purple-600 dark:hover:text-purple-400'
                  }`}
                >
                  {isListening ? (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                      <Mic className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <Mic className="w-5 h-5" />
                  )}
                </button>
                
                <button 
                  type="submit"
                  disabled={!query.trim() || isSearching || isListening}
                  className="p-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 hover:shadow-lg transition-all duration-300"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              {/* Smart Suggestions Dropdown */}
              <AnimatePresence>
                {showSuggestions && !isSearching && filteredSuggestions.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute top-full left-0 right-0 mt-2 p-2 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl shadow-lg overflow-hidden text-left"
                  >
                    <div className="space-y-1">
                      {filteredSuggestions.map((suggestion, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setQuery(suggestion);
                            setShowSuggestions(false);
                            inputRef.current?.focus();
                          }}
                          className="w-full text-left px-4 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 transition-colors flex items-center gap-3 text-sm md:text-base"
                        >
                          <Search className="w-4 h-4 text-slate-400" />
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>

            {/* AI Matching Overlay */}
            <AnimatePresence>
              {isSearching && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-0 right-0 mt-6 flex flex-col items-center justify-center p-6 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border border-white/50 dark:border-white/10 rounded-3xl shadow-2xl"
                >
                  <div className="relative w-16 h-16 mb-4">
                    <div className="absolute inset-0 border-4 border-purple-200 dark:border-purple-900/50 rounded-full" />
                    <motion.div 
                      className="absolute inset-0 border-4 border-purple-600 dark:border-purple-400 rounded-full border-t-transparent"
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Analyzing your request...</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-center max-w-sm">
                    Our AI is scanning thousands of verified experts to find your perfect match.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Smart Tags */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {smartTags.map((tag, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setQuery(tag.label.replace(/^[^\s]+\s/, 'I need '))}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all border backdrop-blur-md shadow-sm hover:shadow-md ${tag.color}`}
              >
                {tag.label}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
