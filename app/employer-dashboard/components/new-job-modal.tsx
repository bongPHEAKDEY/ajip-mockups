"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Save } from "lucide-react";

export function NewJobModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "Phnom Penh",
    salary: "",
    postingDate: new Date().toISOString().split('T')[0],
    skills: "",
  });
  const [filteredJobs, setFilteredJobs] = useState<string[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const jobTitles = [
    "Senior Frontend Engineer",
    "Product Manager",
    "UX/UI Designer",
    "Backend Developer (Node.js)",
    "Data Analyst",
    "Digital Marketing Specialist",
    "Sales Representative",
    "HR Manager",
    "Customer Support Lead",
    "DevOps Engineer"
  ];

  const handleTitleChange = (value: string) => {
    setFormData({...formData, title: value});
    if (value) {
      setFilteredJobs(jobTitles.filter(t => t.toLowerCase().includes(value.toLowerCase())));
      setShowDropdown(true);
    } else {
      setFilteredJobs([]);
      setShowDropdown(false);
    }
  };

  const selectJob = (job: string) => {
    setFormData({...formData, title: job});
    setShowDropdown(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Saving job:", formData);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={onClose}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 z-50 p-8 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold dark:text-white">Create New Posting</h2>
              <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full"><X className="h-5 w-5"/></button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <label className="block text-sm font-medium mb-1">Job Title</label>
                <input required className="w-full bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-purple-500" value={formData.title} onChange={e => handleTitleChange(e.target.value)} />
                {showDropdown && (
                    <div className="absolute z-10 w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg mt-1 max-h-40 overflow-auto shadow-lg">
                        {filteredJobs.map(job => (
                            <button key={job} className="w-full text-left p-3 hover:bg-slate-100 dark:hover:bg-slate-700 text-sm" onClick={() => selectJob(job)}>
                                {job}
                            </button>
                        ))}
                    </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea required className="w-full bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-purple-500 h-24" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Location</label>
                    <input required className="w-full bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-purple-500" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Salary Range</label>
                    <input required className="w-full bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-purple-500" placeholder="$1000 - $2000" value={formData.salary} onChange={e => setFormData({...formData, salary: e.target.value})} />
                  </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Required Skills (comma-separated)</label>
                <input required className="w-full bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-purple-500" value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} />
              </div>

              <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 mt-4">
                <Save className="h-5 w-5" /> Save Posting
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
