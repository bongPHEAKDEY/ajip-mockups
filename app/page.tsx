"use client";

// @AI-DIRECTIVE: DO NOT modify the design, layout, or styling of this page or its components 
// (Navbar, SearchFilter, JobBoard, Footer) unless the user EXPLICITLY requests a redesign.
// Keep this current version exactly as it is.

import { motion } from "motion/react";
import { SearchFilter } from "@/components/search-filter";
import { JobBoard } from "@/components/job-board";
import * as React from "react";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";

export interface Job {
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

const JOBS: Job[] = [
  {
    id: 1,
    title: "Senior Frontend Engineer",
    company: "Vercel",
    location: "Remote, US",
    type: "Full-time",
    salary: "$140k - $180k",
    tags: ["React", "Next.js", "TypeScript"],
    logo: "https://picsum.photos/seed/vercel/100/100",
    postedAt: "2 days ago",
    featured: true,
  },
  {
    id: 2,
    title: "Product Designer",
    company: "Linear",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$130k - $160k",
    tags: ["Figma", "UI/UX", "Prototyping"],
    logo: "https://picsum.photos/seed/linear/100/100",
    postedAt: "5 hours ago",
    featured: false,
  },
  {
    id: 3,
    title: "Backend Developer",
    company: "Stripe",
    location: "Remote, Global",
    type: "Contract",
    salary: "$120k - $150k",
    tags: ["Go", "PostgreSQL", "AWS"],
    logo: "https://picsum.photos/seed/stripe/100/100",
    postedAt: "1 day ago",
    featured: false,
  },
  {
    id: 4,
    title: "Full Stack Engineer",
    company: "Supabase",
    location: "Remote",
    type: "Full-time",
    salary: "$130k - $170k",
    tags: ["PostgreSQL", "TypeScript", "React"],
    logo: "https://picsum.photos/seed/supabase/100/100",
    postedAt: "3 days ago",
    featured: true,
  },
  {
    id: 5,
    title: "DevOps Engineer",
    company: "GitHub",
    location: "Seattle, WA",
    type: "Full-time",
    salary: "$150k - $190k",
    tags: ["Kubernetes", "Docker", "CI/CD"],
    logo: "https://picsum.photos/seed/github/100/100",
    postedAt: "1 week ago",
    featured: false,
  },
  {
    id: 6,
    title: "Data Scientist",
    company: "OpenAI",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$160k - $220k",
    tags: ["Python", "Machine Learning", "PyTorch"],
    logo: "https://picsum.photos/seed/openai/100/100",
    postedAt: "2 weeks ago",
    featured: false,
  },
  {
    id: 7,
    title: "Marketing Manager",
    company: "Nike",
    location: "Portland, OR",
    type: "Full-time",
    salary: "$110k - $140k",
    tags: ["Digital Marketing", "Brand Strategy", "SEO"],
    logo: "https://picsum.photos/seed/nike/100/100",
    postedAt: "3 hours ago",
    featured: true,
  },
  {
    id: 8,
    title: "Financial Analyst",
    company: "Goldman Sachs",
    location: "New York, NY",
    type: "Full-time",
    salary: "$90k - $130k",
    tags: ["Excel", "Financial Modeling", "Valuation"],
    logo: "https://picsum.photos/seed/goldman/100/100",
    postedAt: "1 day ago",
    featured: false,
  },
  {
    id: 9,
    title: "Registered Nurse",
    company: "Mayo Clinic",
    location: "Rochester, MN",
    type: "Full-time",
    salary: "$75k - $105k",
    tags: ["Patient Care", "BLS", "ACLS"],
    logo: "https://picsum.photos/seed/mayo/100/100",
    postedAt: "4 days ago",
    featured: false,
  },
  {
    id: 10,
    title: "Civil Engineer",
    company: "Bechtel",
    location: "Houston, TX",
    type: "Contract",
    salary: "$100k - $140k",
    tags: ["AutoCAD", "Structural Analysis", "Project Management"],
    logo: "https://picsum.photos/seed/bechtel/100/100",
    postedAt: "1 week ago",
    featured: false,
  },
  {
    id: 11,
    title: "Graphic Designer",
    company: "Pentagram",
    location: "London, UK",
    type: "Freelance",
    salary: "$60k - $90k",
    tags: ["Adobe Creative Suite", "Typography", "Branding"],
    logo: "https://picsum.photos/seed/pentagram/100/100",
    postedAt: "2 days ago",
    featured: true,
  },
  {
    id: 12,
    title: "Sales Representative",
    company: "Salesforce",
    location: "Chicago, IL",
    type: "Full-time",
    salary: "$80k - $120k",
    tags: ["B2B Sales", "CRM", "Negotiation"],
    logo: "https://picsum.photos/seed/salesforce/100/100",
    postedAt: "5 hours ago",
    featured: false,
  },
  {
    id: 13,
    title: "HR Business Partner",
    company: "Google",
    location: "Mountain View, CA",
    type: "Full-time",
    salary: "$130k - $170k",
    tags: ["Employee Relations", "Talent Management", "Coaching"],
    logo: "https://picsum.photos/seed/google/100/100",
    postedAt: "3 days ago",
    featured: false,
  },
  {
    id: 14,
    title: "Supply Chain Manager",
    company: "Amazon",
    location: "Seattle, WA",
    type: "Full-time",
    salary: "$120k - $160k",
    tags: ["Logistics", "Inventory Management", "Procurement"],
    logo: "https://picsum.photos/seed/amazon/100/100",
    postedAt: "1 week ago",
    featured: true,
  },
  {
    id: 15,
    title: "Content Writer",
    company: "HubSpot",
    location: "Remote",
    type: "Part-time",
    salary: "$40k - $60k",
    tags: ["Copywriting", "SEO", "Content Strategy"],
    logo: "https://picsum.photos/seed/hubspot/100/100",
    postedAt: "2 weeks ago",
    featured: false,
  },
  {
    id: 16,
    title: "Cybersecurity Analyst",
    company: "CrowdStrike",
    location: "Austin, TX",
    type: "Full-time",
    salary: "$110k - $150k",
    tags: ["Network Security", "Incident Response", "SIEM"],
    logo: "https://picsum.photos/seed/crowdstrike/100/100",
    postedAt: "1 day ago",
    featured: false,
  }
];

export default function Home() {
  const [jobs, setJobs] = React.useState<Job[]>(JOBS);
  const [filteredJobs, setFilteredJobs] = React.useState<Job[]>(JOBS);

  React.useEffect(() => {
    const jobsCollection = collection(db, "jobs");
    const q = query(jobsCollection, orderBy("createdAt", "desc"));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedJobs: Job[] = snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          title: data.title,
          company: data.company,
          location: data.location,
          type: data.type,
          salary: data.salary,
          tags: data.tags || [],
          logo: data.logo || "https://picsum.photos/seed/default/100/100",
          postedAt: data.postedAt || "Recent",
          featured: data.featured || false,
          source: data.source,
        };
      });
      const allJobs = [...fetchedJobs, ...JOBS];
      setJobs(allJobs);
      setFilteredJobs(prev => {
        // If the lengths are the same as the previous jobs, or if it's the initial load, update filteredJobs
        // Otherwise, keep the filtered jobs as they are (assuming a search was performed)
        if (prev.length === JOBS.length) {
          return allJobs;
        }
        return prev;
      });
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-3xl mx-auto mb-16 md:mb-24"
      >
        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-slate-900 dark:text-white leading-[1.1]">
          Don&apos;t search.{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-900 to-purple-700 dark:from-purple-400 dark:to-purple-600">
            Get matched.
          </span>
        </h1>
        <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 font-light max-w-2xl mx-auto leading-relaxed">
          Tell our AI what you&apos;re looking for, or let it analyze your profile to instantly find roles where you&apos;re a 90%+ fit.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <SearchFilter jobs={jobs} onFilteredJobs={setFilteredJobs} />
      </motion.div>
      <div className="mt-20 md:mt-32">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex items-center justify-between mb-10"
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Recommended Jobs
          </h2>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 bg-slate-200/50 dark:bg-slate-800/50 px-4 py-1.5 rounded-full">
            {filteredJobs.filter(job => typeof job.id === 'number').length} jobs
          </p>
        </motion.div>

        <JobBoard jobs={filteredJobs.filter(job => typeof job.id === 'number')} />

        {filteredJobs.filter(job => typeof job.id === 'string').length > 0 && (
          <div className="mt-20">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center justify-between mb-10"
            >
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Live Jobs from around Cambodia
              </h2>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 bg-slate-200/50 dark:bg-slate-800/50 px-4 py-1.5 rounded-full">
                {filteredJobs.filter(job => typeof job.id === 'string').length} jobs
              </p>
            </motion.div>
            <JobBoard jobs={filteredJobs.filter(job => typeof job.id === 'string')} />
          </div>
        )}
      </div>
    </div>
  );
}
