"use client";

// @AI-DIRECTIVE: DO NOT modify the design, layout, or styling of this JobBoard component 
// unless the user EXPLICITLY requests a redesign or refactor of the "find jobs" UI.
// Keep this current version exactly as it is.

import * as React from "react";
import { JobCard } from "./job-card";
import { JobDetailsDrawer } from "./job-details-drawer";
import { motion } from "motion/react";

interface Job {
  id: string | number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  tags: string[];
  logo: string;
  postedAt: string;
  featured: boolean;
  aiReasoning?: string;
  isHiddenGem?: boolean;
  source?: string;
  fitScore?: number;
}

interface JobBoardProps {
  jobs: Job[];
}

export function JobBoard({ jobs }: JobBoardProps) {
  const [selectedJob, setSelectedJob] = React.useState<Job | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {jobs.map((job, index) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.5 + index * 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <JobCard job={job} onClick={() => setSelectedJob(job)} />
          </motion.div>
        ))}
      </div>

      <JobDetailsDrawer
        isOpen={!!selectedJob}
        onClose={() => setSelectedJob(null)}
        job={selectedJob}
      />
    </>
  );
}
