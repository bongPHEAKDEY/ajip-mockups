"use client";

import { motion } from "motion/react";
import { Clock, ShieldCheck, ArrowRight } from "lucide-react";
import Image from "next/image";

const services = [
  {
    id: 1,
    title: "Social Media Audit",
    benefit: "Fix your Facebook reach.",
    time: "2 Days",
    price: "$80",
    image: "https://picsum.photos/seed/social/400/300",
  },
  {
    id: 2,
    title: "Staff Punctuality Training",
    benefit: "Stop late arrivals.",
    time: "1 Day",
    price: "$120",
    image: "https://picsum.photos/seed/training/400/300",
  },
  {
    id: 3,
    title: "Accounting Setup",
    benefit: "Organize your cash flow.",
    time: "3 Days",
    price: "$150",
    image: "https://picsum.photos/seed/accounting/400/300",
  },
  {
    id: 4,
    title: "Menu Redesign",
    benefit: "Increase average order value.",
    time: "1 Week",
    price: "$200",
    image: "https://picsum.photos/seed/menu/400/300",
  },
];

export function GigMenu() {
  return (
    <section className="py-12 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-white/5">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
            Popular Quick-Fixes
          </h2>
          <button className="text-[#005EAA] dark:text-blue-400 font-bold flex items-center gap-1 hover:underline">
            View Menu <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-8 px-4 md:px-0 snap-x snap-mandatory scrollbar-hide">
          {services.map((service) => (
            <motion.div
              key={service.id}
              whileHover={{ y: -5 }}
              className="relative flex-shrink-0 w-[280px] md:w-[320px] rounded-3xl overflow-hidden snap-center bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 shadow-lg dark:shadow-none group cursor-pointer"
            >
              {/* Image */}
              <div className="h-48 w-full relative">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Time Tag */}
                <div className="absolute top-4 right-4 bg-white/80 dark:bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1 shadow-sm">
                  <Clock className="w-3 h-3" />
                  {service.time}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{service.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">{service.benefit}</p>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-black text-[#005EAA] dark:text-blue-400">{service.price}</span>
                    <ShieldCheck className="w-4 h-4 text-green-500" />
                  </div>
                  <button className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors shadow-md">
                    Book Now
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
