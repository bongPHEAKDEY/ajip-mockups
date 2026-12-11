"use client";

import { motion } from "motion/react";
import { MessageSquare, Calendar, ChevronRight } from "lucide-react";

export function PipelineView() {
  const candidates = [
    { name: "Sokhim R.", match: 95 },
    { name: "Chan K.", match: 90 },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
            <h2 className="font-semibold text-lg dark:text-white">Active Pipeline</h2>
            <button className="text-sm text-purple-600 dark:text-purple-400 hover:text-purple-700">View All</button>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {candidates.map((c) => (
            <div key={c.name} className="p-5 flex items-center gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-bold text-sm">
                  {c.name[0]}
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-sm dark:text-white">{c.name}</h4>
                <p className="text-xs text-slate-500">{c.match}% Match</p>
              </div>
              <div className="flex gap-1">
                <button className="p-2 text-slate-400 hover:text-purple-600 rounded-lg"><MessageSquare className="h-4 w-4" /></button>
                <button className="p-2 text-slate-400 hover:text-purple-600 rounded-lg"><Calendar className="h-4 w-4" /></button>
              </div>
              <button className="p-1">
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </button>
            </div>
          ))}
        </div>
    </div>
  );
}
