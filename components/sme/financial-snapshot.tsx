"use client";

import { motion } from "motion/react";
import { Wallet, ArrowUpRight, ShieldCheck } from "lucide-react";

export function FinancialSnapshot() {
  return (
    <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-white/5 py-4 px-6 sticky top-16 z-40 shadow-sm">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-[#005EAA] dark:text-blue-400">
            <Wallet className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Project Budget</p>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">$450.00</h3>
          </div>
        </div>

        <div className="flex gap-6 text-sm">
          <div className="flex flex-col">
            <span className="text-slate-500 dark:text-slate-400 text-xs">Locked in Vault</span>
            <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1">
              $1,200 <ShieldCheck className="w-3 h-3 text-green-500" />
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-slate-500 dark:text-slate-400 text-xs">Released</span>
            <span className="font-bold text-slate-900 dark:text-white">$3,500</span>
          </div>
        </div>

        <button className="bg-[#005EAA] hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors shadow-md w-full md:w-auto justify-center">
          Add Funds <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
