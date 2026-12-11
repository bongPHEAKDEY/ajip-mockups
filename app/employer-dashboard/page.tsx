"use client";

import { useState, useEffect } from "react";
import { Command, Plus, Sparkles } from "lucide-react";
import { MetricsGrid } from "./components/metrics-grid";
import { ApplicationFunnel } from "./components/application-funnel";
import { JobsAtAGlance } from "./components/jobs-at-a-glance";
import { PipelineView } from "./components/pipeline-view";
import { CommandPalette } from "./components/command-palette";
import { ZeroDraftModal } from "./components/zero-draft-modal";
import { NewJobModal } from "./components/new-job-modal";

export default function EmployerDashboard() {
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isZeroDraftOpen, setIsZeroDraftOpen] = useState(false);
  const [isNewJobOpen, setIsNewJobOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-10 font-sans text-slate-900 dark:text-slate-100">
      
      <CommandPalette isOpen={isPaletteOpen} onClose={() => setIsPaletteOpen(false)} />
      <ZeroDraftModal isOpen={isZeroDraftOpen} onClose={() => setIsZeroDraftOpen(false)} />
      <NewJobModal isOpen={isNewJobOpen} onClose={() => setIsNewJobOpen(false)} />

      {/* Top Bar */}
      <header className="flex items-center justify-between mb-10">
        <div>
            <h1 className="text-2xl font-bold">Employer Workspace</h1>
            <p className="text-slate-500 text-sm">Managing your talent pipeline</p>
        </div>
        <div className="flex items-center gap-3">
            <button 
                onClick={() => setIsPaletteOpen(true)}
                className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2 rounded-lg text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors shadow-sm"
            >
                <Command className="h-4 w-4" />
                <span>Search / Actions</span>
                <span className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-[10px]">Cmd+K</span>
            </button>
            <button 
                onClick={() => setIsZeroDraftOpen(true)}
                className="flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-purple-200 transition"
            >
                <Sparkles className="h-4 w-4" />
                AI Architect
            </button>
            <button 
                onClick={() => setIsNewJobOpen(true)}
                className="bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 hover:bg-purple-700 transition"
            >
                <Plus className="h-4 w-4" />
                Post New Job
            </button>
        </div>
      </header>

      {/* Metrics Section */}
      <MetricsGrid />

      {/* New Sections */}
      <div className="grid md:grid-cols-2 gap-6 my-6">
        <ApplicationFunnel />
        <JobsAtAGlance />
      </div>
      
      {/* Pipeline Section */}
      <PipelineView />
    </div>
  );
}
