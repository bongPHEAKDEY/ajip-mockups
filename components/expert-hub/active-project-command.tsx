"use client";

import { motion } from "motion/react";
import { Mic, Activity, Clock } from "lucide-react";

export function ActiveProjectCommand() {
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 1 }}
      className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-200 dark:border-white/10 p-4 z-50 shadow-2xl"
    >
      <div className="container mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400">
            <Activity className="w-4 h-4 text-green-500" />
            <span>Active Project:</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400 font-bold border border-purple-200 dark:border-purple-800/50">
              SC
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">Sophea Chen (CFO)</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3" /> Milestone 1: Due in 2 days
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:block text-right">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Burn Rate</p>
            <p className="font-mono font-bold text-slate-900 dark:text-white">$1,200 / $5,000</p>
          </div>
          
          <button className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white p-3 rounded-full transition-colors">
            <Mic className="w-5 h-5" />
          </button>
          
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-purple-500/25 transition-all">
            View Dashboard
          </button>
        </div>
      </div>
    </motion.div>
  );
}
