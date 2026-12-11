"use client";

import { motion } from "motion/react";
import { ShoppingBag, Clock, Tag, Scan } from "lucide-react";

const gigs = [
  {
    id: 1,
    title: "Financial Health Audit",
    price: "$250",
    duration: "1 Day",
    description: "Deep dive into your P&L to find leaks.",
    color: "bg-blue-500",
  },
  {
    id: 2,
    title: "Sales Force Training",
    price: "$180",
    duration: "2 Hours",
    description: "Intensive workshop for retail staff.",
    color: "bg-green-500",
  },
  {
    id: 3,
    title: "Social Media Audit",
    price: "$80",
    duration: "4 Hours",
    description: "Review of your last 30 posts + strategy.",
    color: "bg-purple-500",
  },
  {
    id: 4,
    title: "Legal Contract Review",
    price: "$150",
    duration: "1 Day",
    description: "Standard employment contract check.",
    color: "bg-orange-500",
  },
];

export function FractionalMenu() {
  return (
    <section className="py-20 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-white/5">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-sm font-bold mb-6">
            <ShoppingBag className="w-4 h-4" />
            <span>Low-Friction Entry</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">
            The Fractional Menu.
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Scared of long contracts? Buy a fixed-price diagnostic gig. Scan to hire instantly.
          </p>
        </div>

        <div className="flex overflow-x-auto pb-8 gap-6 snap-x snap-mandatory scrollbar-hide">
          {gigs.map((gig) => (
            <motion.div
              key={gig.id}
              whileHover={{ scale: 1.02 }}
              className="min-w-[300px] md:min-w-[350px] snap-center bg-slate-50 dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-white/5 relative overflow-hidden group"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 ${gig.color} opacity-10 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-150`} />
              
              <div className="flex justify-between items-start mb-6">
                <div className={`p-3 rounded-2xl ${gig.color} text-white shadow-lg shadow-${gig.color}/30`}>
                  <Tag className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-slate-900 dark:text-white">{gig.price}</p>
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Fixed Price</p>
                </div>
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{gig.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 min-h-[40px]">{gig.description}</p>

              <div className="flex items-center gap-4 text-xs font-bold text-slate-500 dark:text-slate-400 mb-8">
                <span className="flex items-center gap-1 bg-white dark:bg-slate-900 px-3 py-1 rounded-full border border-slate-200 dark:border-white/10">
                  <Clock className="w-3 h-3" /> {gig.duration}
                </span>
                <span className="flex items-center gap-1 bg-white dark:bg-slate-900 px-3 py-1 rounded-full border border-slate-200 dark:border-white/10">
                  <ShoppingBag className="w-3 h-3" /> Instant Delivery
                </span>
              </div>

              <button className={`w-full ${gig.color} text-white py-4 rounded-xl font-bold hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2`}>
                <Scan className="w-5 h-5" />
                Scan to Hire
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
