"use client";

import { motion } from "motion/react";
import { Users, Zap, CheckCircle } from "lucide-react";
import Image from "next/image";

export function TeamPods() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-sm font-bold mb-6">
              <Users className="w-4 h-4" />
              <span>Team-as-a-Service Pods</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">
              The Multiplier Effect.
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Get a $6,000/mo management result for a $1,500/mo fractional cost.
              The Expert sets the strategy; the Interns do the manual work.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Pod Card 1 */}
          <motion.div
            whileHover={{ y: -10 }}
            className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-white/5 shadow-xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500 opacity-10 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-150" />
            
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 rounded-2xl bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 shadow-lg shadow-purple-500/20">
                <Zap className="w-6 h-6" />
              </div>
              <div className="text-right">
                <p className="text-2xl font-black text-slate-900 dark:text-white">$1,500/mo</p>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">vs $6,000 Traditional</p>
              </div>
            </div>

            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Growth Marketing Pod</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
              Complete social media management & ad strategy.
            </p>

            <div className="flex items-center gap-4 mb-8">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-700 overflow-hidden relative">
                  <Image src="https://picsum.photos/seed/leader1/50/50" alt="Leader" fill className="object-cover" />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-700 overflow-hidden relative">
                  <Image src="https://picsum.photos/seed/intern1/50/50" alt="Intern" fill className="object-cover" />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-700 overflow-hidden relative">
                  <Image src="https://picsum.photos/seed/intern2/50/50" alt="Intern" fill className="object-cover" />
                </div>
              </div>
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                <span className="block text-slate-900 dark:text-white">1 Strategist</span>
                <span>+ 2 Execution Interns</span>
              </div>
            </div>

            <ul className="space-y-3 mb-8 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" /> Weekly Strategy Call
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" /> Daily Content Creation
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" /> Monthly Report
              </li>
            </ul>

            <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-xl font-bold transition-colors shadow-lg shadow-purple-500/25">
              Hire This Pod
            </button>
          </motion.div>

          {/* Pod Card 2 */}
          <motion.div
            whileHover={{ y: -10 }}
            className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-white/5 shadow-xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 opacity-10 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-150" />
            
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 shadow-lg shadow-blue-500/20">
                <Zap className="w-6 h-6" />
              </div>
              <div className="text-right">
                <p className="text-2xl font-black text-slate-900 dark:text-white">$2,000/mo</p>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">vs $8,000 Traditional</p>
              </div>
            </div>

            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Tech Ops Pod</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
              System automation, CRM setup, and data entry.
            </p>

            <div className="flex items-center gap-4 mb-8">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-700 overflow-hidden relative">
                  <Image src="https://picsum.photos/seed/leader2/50/50" alt="Leader" fill className="object-cover" />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-700 overflow-hidden relative">
                  <Image src="https://picsum.photos/seed/intern3/50/50" alt="Intern" fill className="object-cover" />
                </div>
              </div>
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                <span className="block text-slate-900 dark:text-white">1 Tech Lead</span>
                <span>+ 1 Data Specialist</span>
              </div>
            </div>

            <ul className="space-y-3 mb-8 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" /> System Architecture
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" /> Data Migration
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" /> Staff Training
              </li>
            </ul>

            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold transition-colors shadow-lg shadow-blue-500/25">
              Hire This Pod
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
