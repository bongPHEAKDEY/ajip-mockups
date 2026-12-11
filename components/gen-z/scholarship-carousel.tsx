"use client";

import { useState } from "react";
import { Clock, Send, CheckCircle2 } from "lucide-react";

const scholarships = [
  {
    id: 1,
    country: "USA",
    flag: "🇺🇸",
    title: "FULBRIGHT",
    amount: "$50,000 Grant",
    deadline: "2d 14h",
    progress: 82,
    note: "Full tuition, airfare & living stipend for Cambodian graduates",
  },
  {
    id: 2,
    country: "UK",
    flag: "🇬🇧",
    title: "CHEVENING",
    amount: "100% Funded Master's",
    deadline: "5d 08h",
    progress: 68,
    note: "1-year Master's degree at any top UK university",
  },
  {
    id: 3,
    country: "AUS",
    flag: "🇦🇺",
    title: "AUSTRALIA AWARDS",
    amount: "$45,000 Grant",
    deadline: "1w 2d",
    progress: 55,
    note: "Undergraduate & Postgraduate degrees in Australia",
  },
  {
    id: 4,
    country: "JPN",
    flag: "🇯🇵",
    title: "MEXT JAPAN",
    amount: "Full Tuition + Stipend",
    deadline: "3w 1d",
    progress: 40,
    note: "Tech, Engineering & Research tracks in Tokyo / Osaka",
  },
  {
    id: 5,
    country: "SGP",
    flag: "🇸🇬",
    title: "ASEAN DIGITAL GRANT",
    amount: "$28,000 Tech Fellowship",
    deadline: "1mo",
    progress: 25,
    note: "Computer Science & AI Exchange in Singapore",
  },
];

export function ScholarshipCarousel() {
  const [selectedId, setSelectedId] = useState<number>(1);
  const [remindedIds, setRemindedIds] = useState<number[]>([]);

  const activeScholarship =
    scholarships.find((s) => s.id === selectedId) || scholarships[0];
  const isReminded = remindedIds.includes(activeScholarship.id);

  const toggleRemind = (id: number) => {
    setRemindedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="container mx-auto px-4 text-center mb-10">
        <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-3">
          FUTURE{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-600 dark:from-purple-400 dark:to-pink-500">
            DREAMS.
          </span>
        </h2>
        <p className="text-slate-600 dark:text-slate-400">
          Select a country below to preview live scholarship grants and deadlines.
        </p>
      </div>

      {/* Interactive Story Selector */}
      <div className="flex justify-center gap-6 sm:gap-8 overflow-x-auto pb-6 px-4">
        {scholarships.map((s) => {
          const isSelected = s.id === selectedId;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedId(s.id)}
              className="flex flex-col items-center gap-2.5 cursor-pointer group focus:outline-none"
            >
              <div
                className={`w-20 h-20 rounded-full p-[3px] transition-transform duration-300 shadow-lg ${
                  isSelected
                    ? "bg-gradient-to-tr from-cyan-400 via-blue-500 to-lime-400 scale-110"
                    : "bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 opacity-75 group-hover:opacity-100 group-hover:scale-105"
                }`}
              >
                <div className="w-full h-full rounded-full bg-white dark:bg-slate-900 border-[3px] border-white dark:border-slate-950 flex items-center justify-center text-3xl">
                  {s.flag}
                </div>
              </div>
              <div className="text-center">
                <p
                  className={`text-sm font-bold ${
                    isSelected
                      ? "text-cyan-600 dark:text-cyan-400"
                      : "text-slate-900 dark:text-white"
                  }`}
                >
                  {s.country}
                </p>
                <p className="text-xs font-mono tabular-nums text-slate-500">
                  {s.deadline}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Scholarship Card */}
      <div className="max-w-md mx-auto mt-6 bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 relative p-8 shadow-2xl text-center space-y-6">
        {/* Progress Indicator Bars */}
        <div className="flex gap-1.5">
          {scholarships.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-label={`View ${s.title}`}
              onClick={() => setSelectedId(s.id)}
              className={`h-1.5 flex-1 rounded-full transition-colors cursor-pointer ${
                s.id === selectedId
                  ? "bg-slate-900 dark:bg-white"
                  : "bg-slate-200 dark:bg-slate-800"
              }`}
            />
          ))}
        </div>

        <div className="pt-4">
          <div className="text-6xl mb-4">{activeScholarship.flag}</div>
          <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-1">
            {activeScholarship.title}
          </h3>
          <p className="text-xl text-cyan-600 dark:text-cyan-400 font-bold mb-2">
            {activeScholarship.amount}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
            {activeScholarship.note}
          </p>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/70 rounded-2xl p-4 w-full border border-slate-200/80 dark:border-slate-700">
          <div className="flex justify-between items-center mb-2 text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-semibold">
              Application Window Closing
            </span>
            <span className="text-rose-500 dark:text-rose-400 font-bold font-mono tabular-nums flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {activeScholarship.deadline} left
            </span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
            <div
              className="h-full bg-rose-500 transition-all duration-300"
              style={{ width: `${activeScholarship.progress}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => toggleRemind(activeScholarship.id)}
          className={`w-full py-4 font-bold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer ${
            isReminded
              ? "bg-lime-500 text-slate-950"
              : "bg-blue-600 hover:bg-blue-500 text-white"
          }`}
        >
          {isReminded ? (
            <>
              <CheckCircle2 className="w-5 h-5" />
              Reminder Saved for {activeScholarship.title}
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Remind Me on Telegram
            </>
          )}
        </button>
      </div>
    </section>
  );
}
