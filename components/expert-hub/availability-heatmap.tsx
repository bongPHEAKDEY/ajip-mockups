"use client";

import { motion } from "motion/react";
import { Calendar, Clock, AlertCircle } from "lucide-react";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const hours = ["9AM", "10AM", "11AM", "12PM", "1PM", "2PM", "3PM", "4PM", "5PM"];

export function AvailabilityHeatmap() {
  return (
    <section className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-white/5">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm font-bold mb-6">
              <Calendar className="w-4 h-4" />
              <span>Real-time Capacity</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-4">
              Availability Heatmap.
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl">
              See exactly when your fractional expert is available. Green means go.
            </p>
          </div>
          <div className="flex items-center gap-4 text-sm font-bold">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" /> Available
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" /> Booked
            </div>
          </div>
        </div>

        <div className="overflow-x-auto pb-4">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-8 gap-2 mb-2">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Time</div>
              {days.map((day) => (
                <div key={day} className="text-center text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {day}
                </div>
              ))}
            </div>

            {hours.map((hour) => (
              <div key={hour} className="grid grid-cols-8 gap-2 mb-2">
                <div className="text-xs font-bold text-slate-400 flex items-center">{hour}</div>
                {days.map((day) => {
                  const isBooked = Math.random() > 0.6;
                  return (
                    <motion.div
                      key={`${day}-${hour}`}
                      whileHover={{ scale: 1.1 }}
                      className={`h-10 rounded-lg ${
                        isBooked ? "bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50" : "bg-green-100 dark:bg-green-900/20 border border-green-200 dark:border-green-800/50 cursor-pointer hover:bg-green-200 dark:hover:bg-green-800/40"
                      }`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-100 dark:border-yellow-800/30 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">Expert Fully Booked?</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Our AI can suggest a <span className="font-bold underline cursor-pointer">Tier 1 Peer</span> with a 95% skill match or add you to the waitlist.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
