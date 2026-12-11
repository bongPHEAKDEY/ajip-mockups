"use client";

import { motion } from "motion/react";
import { ShieldCheck, Lock, CheckCircle, ArrowRight } from "lucide-react";

export function EscrowVault() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-bold mb-6">
            <ShieldCheck className="w-4 h-4" />
            <span>ABA Escrow & Milestone Vault</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">
            The Trust Layer.
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Funds are locked, not spent. You only release payment when the work is verified.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 dark:bg-slate-800 -z-10 hidden md:block" />

          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-white/5 shadow-xl text-center relative"
            >
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/50">
                <Lock className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">1. Lock Funds</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Scan KHQR to lock Phase 1 payment in the secure vault.
              </p>
            </motion.div>

            {/* Step 2 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-white/5 shadow-xl text-center relative"
            >
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800/50">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">2. Verify Work</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Expert uploads evidence (PDF/Video). You review it.
              </p>
            </motion.div>

            {/* Step 3 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-white/5 shadow-xl text-center relative"
            >
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 dark:text-green-400 border border-green-200 dark:border-green-800/50">
                <ArrowRight className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">3. Release</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Click &quot;Approve&quot; to instantly release funds to the expert.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
