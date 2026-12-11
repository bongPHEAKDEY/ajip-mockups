"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Sparkles, Link as LinkIcon, FileText, Mic, Globe } from "lucide-react";

export function ZeroDraftModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [jobTitle, setJobTitle] = useState("");
  const [isKhmer, setIsKhmer] = useState(false);
  const [status, setStatus] = useState<'idle' | 'generating' | 'success'>('idle');

  const handleGenerate = () => {
    setStatus('generating');
    setTimeout(() => {
        setStatus('success');
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={onClose}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 z-50 p-8"
              onClick={(e) => e.stopPropagation()}
            >
              {status === 'success' ? (
                <div className="text-center py-10">
                    <div className="h-20 w-20 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Sparkles className="h-10 w-10" />
                    </div>
                    <h2 className="text-2xl font-bold dark:text-white mb-2">Job Description Ready!</h2>
                    <p className="text-slate-500 mb-8 max-w-sm mx-auto">Your AI-optimized draft for &ldquo;{jobTitle}&rdquo; has been generated. Ready to review and publish it?</p>
                    <div className="flex gap-3 justify-center">
                        <button onClick={onClose} className="px-6 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold hover:bg-slate-200">Review Draft</button>
                        <button className="px-6 py-3 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700">Publish Now</button>
                    </div>
                </div>
            ) : status === 'generating' ? (
                <div className="text-center py-20">
                    <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        className="h-16 w-16 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-6"
                    />
                    <h2 className="text-xl font-bold dark:text-white">Architecting your JD...</h2>
                    <p className="text-slate-500 mt-2">Checking market rates and optimizing for the Phnom Penh market.</p>
                </div>
            ) : (
                <>
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h2 className="text-2xl font-bold dark:text-white">Zero-Draft Architect</h2>
                            <p className="text-slate-500 text-sm">AI-powered job drafting in 60 seconds.</p>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full"><X className="h-5 w-5"/></button>
                    </div>

                    <div className="space-y-4 mb-6">
                        <input 
                            value={jobTitle}
                            onChange={(e) => setJobTitle(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-purple-500"
                            placeholder="Enter Job Title (e.g. Senior Frontend Engineer)"
                        />
                        <div className="grid grid-cols-3 gap-3">
                            <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-purple-50 dark:hover:bg-slate-800 text-sm font-medium">
                                <LinkIcon className="h-5 w-5 text-purple-500" /> URL-to-Draft
                            </button>
                            <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-purple-50 dark:hover:bg-slate-800 text-sm font-medium">
                                <FileText className="h-5 w-5 text-purple-500" /> PDF/Remodel
                            </button>
                            <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-purple-50 dark:hover:bg-slate-800 text-sm font-medium">
                                <Mic className="h-5 w-5 text-purple-500" /> Voice-to-JD
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-800 p-4 rounded-xl mb-6">
                        <div className="flex items-center gap-2">
                            <Globe className="h-5 w-5 text-purple-500" />
                            <span className="font-medium text-sm">Cambodia-First: Auto-Translate</span>
                        </div>
                        <button 
                          onClick={() => setIsKhmer(!isKhmer)}
                          className={`relative w-12 h-6 rounded-full transition-colors ${isKhmer ? "bg-purple-600" : "bg-slate-300"}`}
                        >
                            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${isKhmer ? "left-7" : "left-1"}`} />
                        </button>
                    </div>

                    <button 
                        onClick={handleGenerate}
                        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-4 rounded-2xl flex items-center justify-center gap-2 text-lg"
                    >
                        <Sparkles className="h-5 w-5" /> Generate Job Description
                    </button>
                </>
            )}
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
