"use client";

import { motion } from "motion/react";
import { TrendingUp, Code, Briefcase } from "lucide-react";

const GUILDS = [
  {
    id: "growth",
    name: "Growth & Revenue",
    roles: "Fractional CMOs, Sales Directors",
    count: 124,
    icon: TrendingUp,
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    id: "tech",
    name: "Product & Tech",
    roles: "CTOs, System Architects, UI/UX",
    count: 89,
    icon: Code,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    id: "ops",
    name: "Operations & Finance",
    roles: "CFOs, Supply Chain, HR",
    count: 56,
    icon: Briefcase,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
];

export function ExpertGuilds() {
  return (
    <section className="py-12 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6">
          {GUILDS.map((guild, index) => (
            <motion.div
              key={guild.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-purple-500/30 hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${guild.bg} ${guild.color} group-hover:scale-110 transition-transform`}>
                <guild.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-lg group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                  {guild.name}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                  {guild.roles}
                </p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-medium text-slate-400">
                    {guild.count} Experts Online
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
