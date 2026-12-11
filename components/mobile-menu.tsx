"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Find Jobs", href: "/" },
  { name: "Profile Builder", href: "/profile-builder" },
  { name: "Dashboard", href: "/dashboard" },
  { name: "GenZ Hub", href: "/gen-z-hub", gradient: "from-blue-400 to-green-400" },
  { name: "SME Hub", href: "/sme-hub", color: "text-[#005EAA] dark:text-blue-400" },
  { name: "Expert Hub", href: "/expert-hub", gradient: "from-purple-600 to-pink-500" },
];

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close menu when route changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsOpen(false);
  }, [pathname]);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <div className="md:hidden flex items-center">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 ml-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 left-0 right-0 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 shadow-xl z-50 overflow-y-auto max-h-[calc(100vh-5rem)]"
          >
            <nav className="flex flex-col p-4 gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`px-4 py-3 rounded-lg text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400"
                        : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
                    }`}
                  >
                    <span
                      className={
                        link.gradient && !isActive
                          ? `text-transparent bg-clip-text bg-gradient-to-r ${link.gradient}`
                          : link.color && !isActive
                          ? link.color
                          : ""
                      }
                    >
                      {link.name}
                    </span>
                  </Link>
                );
              })}
              
              <div className="h-px bg-slate-200 dark:bg-slate-800 my-3 mx-4" />
              
              <div className="flex flex-col gap-3 px-4 pb-4">
                <button className="w-full py-2.5 rounded-lg font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                  Log in
                </button>
                <button className="w-full py-2.5 rounded-lg font-bold text-slate-900 bg-yellow-400 hover:bg-yellow-500 transition-colors shadow-sm">
                  Sign up
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
