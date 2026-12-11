"use client";

import { motion } from "motion/react";

export function MetricsGrid() {
  const metrics = [
    { title: "Active jobs", value: "4" },
    { title: "Total applicants", value: "67", extra: "+18 this week" },
    { title: "In pipeline", value: "11" },
    { title: "Hires this month", value: "2", extra: "vs 0 last month" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {metrics.map((m, i) => (
        <motion.div 
            key={m.title}
            className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
        >
          <p className="text-3xl font-bold dark:text-white mb-1">{m.value}</p>
          <p className="text-sm text-slate-500">{m.title}</p>
          {m.extra && (
            <p className="text-xs text-green-600 mt-2 font-medium">{m.extra}</p>
          )}
        </motion.div>
      ))}
    </div>
  );
}
