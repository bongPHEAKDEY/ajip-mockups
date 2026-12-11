"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Command, Search, UserCheck, Mail, ArrowRight } from "lucide-react";

export function CommandPalette({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");

  const commands = [
    { title: "Shortlist all Python devs", icon: UserCheck, action: () => alert("Shortlisted Python devs!") },
    { title: "Draft rejection email to group B", icon: Mail, action: () => alert("Drafting rejection email...") },
    { title: "View Pipeline", icon: Search, action: () => alert("Navigating to pipeline...") },
  ];

  const filteredCommands = commands.filter(c => c.title.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        isOpen ? onClose() : null; // Toggle logic outside this component
      }
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 z-50 p-2"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100 dark:border-slate-800">
              <Search className="h-5 w-5 text-slate-400" />
              <input 
                autoFocus
                placeholder="What do you want to do?"
                className="w-full bg-transparent focus:outline-none text-slate-900 dark:text-white"
                onChange={(e) => setQuery(e.target.value)}
              />
              <span className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">ESC</span>
            </div>
            <div className="p-2">
              {filteredCommands.map((c, i) => (
                <button 
                  key={i} 
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-slate-800 transition-colors"
                  onClick={() => { c.action(); onClose(); }}
                >
                  <div className="flex items-center gap-3">
                    <c.icon className="h-4 w-4 text-purple-500" />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{c.title}</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-300" />
                </button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
