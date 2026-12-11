"use client";

// @AI-DIRECTIVE: DO NOT modify the design, layout, or styling of this page or its components 
// unless the user EXPLICITLY requests a redesign.
// Keep this current version exactly as it is.

import { BarChart3, TrendingUp, Eye, CheckCircle2, Sparkles, Clock } from "lucide-react";
import { motion } from "motion/react";

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-2 tracking-tight">
              Welcome back, Alex
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Here&apos;s what&apos;s happening with your job search today.
            </p>
          </div>
          <button className="bg-purple-900 hover:bg-purple-800 text-white px-6 py-2.5 rounded-xl font-semibold transition-all duration-300 shadow-md flex items-center gap-2 w-fit">
            <Sparkles className="h-4 w-4" />
            Improve Profile Score
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-2xl">
                <Eye className="h-6 w-6" />
              </div>
              <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +12%
              </span>
            </div>
            <p className="text-sm text-slate-500 font-medium mb-1">Profile Views</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">248</h3>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-2xl">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +4
              </span>
            </div>
            <p className="text-sm text-slate-500 font-medium mb-1">Applications Sent</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">18</h3>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-2xl">
                <Sparkles className="h-6 w-6" />
              </div>
              <span className="text-sm font-medium text-slate-400">vs last week</span>
            </div>
            <p className="text-sm text-slate-500 font-medium mb-1">Avg. AI Match Score</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">86%</h3>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-2xl">
                <BarChart3 className="h-6 w-6" />
              </div>
              <span className="text-sm font-medium text-slate-400">Interviews</span>
            </div>
            <p className="text-sm text-slate-500 font-medium mb-1">Active Processes</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">3</h3>
          </motion.div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Recent Applications</h2>
            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="p-6 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"></div>
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white">Senior Frontend Engineer</h4>
                        <p className="text-sm text-slate-500">TechCorp Inc. • Applied 2 days ago</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-bold">
                        Under Review
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">AI Job Alerts</h2>
            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
              <div className="space-y-6">
                {[1, 2].map((i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1">
                      <div className="p-2 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-full">
                        <Sparkles className="h-4 w-4" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1">New 95% Match Found</h4>
                      <p className="text-xs text-slate-500 mb-2">Product Designer at DesignCo matches your skills perfectly.</p>
                      <button className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:text-purple-700">View Job &rarr;</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
    </div>
  );
}
