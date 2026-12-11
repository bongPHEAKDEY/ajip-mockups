import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/20 dark:border-slate-800/50 bg-slate-50/60 dark:bg-slate-950/60 backdrop-blur-xl transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="group-hover:scale-105 transition-transform duration-300">
            <Logo className="h-8 w-8" />
          </div>
          <span className="font-display font-bold text-2xl text-[#581c87]">
            ajip.ai
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-500 dark:text-slate-400">
          <Link href="/" className="text-slate-900 dark:text-white">
            Find Jobs
          </Link>
          <Link
            href="/profile-builder"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Profile Builder
          </Link>
          <Link
            href="/dashboard"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/employer-dashboard"
            className="hover:text-slate-900 dark:hover:text-white transition-colors text-purple-600 dark:text-purple-400 font-bold"
          >
            Employers
          </Link>
          <Link
            href="/gen-z-hub"
            className="hover:text-slate-900 dark:hover:text-white transition-colors text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400 font-bold"
          >
            GenZ Hub
          </Link>
          <Link
            href="/sme-hub"
            className="hover:text-slate-900 dark:hover:text-white transition-colors text-[#005EAA] dark:text-blue-400 font-bold"
          >
            SME Hub
          </Link>
          <Link
            href="/expert-hub"
            className="hover:text-slate-900 dark:hover:text-white transition-colors text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 font-bold"
          >
            Expert Hub
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-5">
          <ThemeToggle />
          <div className="hidden sm:flex items-center gap-4">
            <button className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-purple-900 dark:hover:text-purple-400 transition-colors">
              Log in
            </button>
            <button className="bg-yellow-400 text-slate-900 text-sm font-bold px-6 py-2.5 rounded-full hover:scale-105 hover:bg-yellow-500 transition-all duration-300 shadow-md">
              Sign up
            </button>
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
