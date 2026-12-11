"use client";

import { motion } from "motion/react";
import { CheckCircle, Clock, AlertCircle, Mic, FileText } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "Cafe Rebranding",
    status: "Execution Phase",
    color: "bg-green-500",
    progress: 65,
    team: ["https://picsum.photos/seed/expert1/50/50", "https://picsum.photos/seed/intern1/50/50"],
    action: "Review Logo Drafts",
  },
  {
    id: 2,
    title: "Inventory System Setup",
    status: "Action Required",
    color: "bg-yellow-500",
    progress: 40,
    team: ["https://picsum.photos/seed/expert2/50/50"],
    action: "Approve Software Purchase",
  },
  {
    id: 3,
    title: "Staff Training Manual",
    status: "Strategy Phase",
    color: "bg-blue-500",
    progress: 20,
    team: ["https://picsum.photos/seed/expert3/50/50"],
    action: "Schedule Kickoff Call",
  },
];

export function ActiveProjects() {
  return (
    <section className="py-12 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-white/5">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-8">
          Active Missions
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-lg dark:shadow-none p-6 relative group"
            >
              {/* Status Bar */}
              <div className={`absolute top-0 left-0 w-full h-2 ${project.color}`} />

              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{project.title}</h3>
                  <p className={`text-xs font-bold ${project.color.replace('bg-', 'text-')} mt-1`}>
                    {project.status}
                  </p>
                </div>
                <div className="relative w-12 h-12 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="transparent"
                      className="text-slate-100 dark:text-slate-800"
                    />
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="transparent"
                      strokeDasharray={126}
                      strokeDashoffset={126 - (126 * project.progress) / 100}
                      className={`${project.color.replace('bg-', 'text-')}`}
                    />
                  </svg>
                  <span className="absolute text-xs font-bold text-slate-700 dark:text-slate-300">{project.progress}%</span>
                </div>
              </div>

              {/* Team Avatars */}
              <div className="flex -space-x-2 mb-6">
                {project.team.map((img, i) => (
                  <div key={i} className="relative w-8 h-8 rounded-full border-2 border-white dark:border-slate-900 overflow-hidden">
                    <Image
                      src={img}
                      alt="Team Member"
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-white dark:border-slate-900 flex items-center justify-center text-xs font-bold text-slate-500">
                  +
                </div>
              </div>

              {/* Action Area */}
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-100 dark:border-white/5">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Next Action</span>
                  <AlertCircle className="w-4 h-4 text-red-500" />
                </div>
                <p className="text-sm font-medium text-slate-900 dark:text-white mb-4">{project.action}</p>
                
                <div className="flex gap-2">
                  <button className="flex-1 bg-[#005EAA] hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-bold transition-colors shadow-sm">
                    Approve
                  </button>
                  <button className="p-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-white/10 rounded-lg text-slate-500 hover:text-[#005EAA] dark:hover:text-blue-400 transition-colors">
                    <Mic className="w-5 h-5" />
                  </button>
                  <button className="p-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-white/10 rounded-lg text-slate-500 hover:text-[#005EAA] dark:hover:text-blue-400 transition-colors">
                    <FileText className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
