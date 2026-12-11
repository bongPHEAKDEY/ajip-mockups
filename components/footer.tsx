"use client";
import { useState } from "react";
import Link from "next/link";
import { Twitter, Github, Linkedin, ChevronDown } from "lucide-react";
import { Logo } from "./logo";
import { motion, AnimatePresence } from "motion/react";

export function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  const footerLinks = [
    {
      title: "For Job Seekers",
      links: [
        { name: "Browse Jobs", href: "#" },
        { name: "Browse Companies", href: "#" },
        { name: "Salary Calculator", href: "#" },
        { name: "Career Advice", href: "#" },
      ],
    },
    {
      title: "For Employers",
      links: [
        { name: "Post a Job", href: "#" },
        { name: "Search Resumes", href: "#" },
        { name: "Pricing", href: "#" },
        { name: "Employer Resources", href: "#" },
      ],
    },
    {
      title: "ajip.ai",
      links: [
        { name: "About Us", href: "#" },
        { name: "Contact", href: "#" },
        { name: "Privacy Policy", href: "#" },
        { name: "Terms of Service", href: "#" },
      ],
    },
  ];

  return (
    <footer className="relative mt-20 border-t border-white/10 bg-white/5 dark:bg-slate-950/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Logo className="h-8 w-8" />
              <span className="font-sans font-bold text-2xl tracking-tight text-slate-900 dark:text-white">
                ajip.ai
              </span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 leading-relaxed">
              Connecting top talent with the world&apos;s most innovative
              companies. Your next career move starts here.
            </p>
            <div className="flex items-center gap-4 text-slate-400">
              <Link href="#" className="hover:text-purple-500 transition-colors"><Twitter className="h-5 w-5" /></Link>
              <Link href="#" className="hover:text-purple-500 transition-colors"><Github className="h-5 w-5" /></Link>
              <Link href="#" className="hover:text-purple-500 transition-colors"><Linkedin className="h-5 w-5" /></Link>
            </div>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-8">
            {footerLinks.map((section) => (
              <div key={section.title} className="border-b border-white/10 md:border-none pb-4 md:pb-0">
                <button
                  onClick={() => toggleSection(section.title)}
                  className="flex items-center justify-between w-full md:cursor-default"
                >
                  <h3 className="font-sans font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider text-xs">
                    {section.title}
                  </h3>
                  <ChevronDown className={`md:hidden h-4 w-4 transition-transform ${openSection === section.title ? 'rotate-180' : ''}`} />
                </button>
                
                {/* Desktop: Always visible */}
                <ul className="hidden md:block space-y-3 mt-4 text-sm text-slate-500 dark:text-slate-400">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="hover:text-purple-500 transition-colors">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>

                {/* Mobile: Accordion */}
                <AnimatePresence>
                  {openSection === section.title && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="md:hidden space-y-3 mt-4 text-sm text-slate-500 dark:text-slate-400"
                    >
                      {section.links.map((link) => (
                        <li key={link.name}>
                          <Link href={link.href} className="hover:text-purple-500 transition-colors">
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-sans">
            &copy; {new Date().getFullYear()} ajip.ai | Ajip Consulting | All Rights Reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-slate-500 dark:text-slate-400 font-sans">
            <Link href="#" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors">English (US)</Link>
            <Link href="#" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
