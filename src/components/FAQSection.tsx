"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/site-config";

export function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-theme-alt border-t border-theme">
      <div className="site-container">
        <div className="text-center mb-12">
          <span className="inline-block font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#168BFF] mb-3">
            FAQ
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-theme-main">
            Clear answers before we start.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`rounded-2xl card-theme overflow-hidden transition-all ${
                  isOpen ? "border-[#168BFF]/55" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display font-medium text-base sm:text-lg text-theme-main">
                    {item.q}
                  </span>
                  <span
                    className={`shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 bg-[#168BFF] border-[#168BFF] text-white"
                        : "chip-theme text-theme-muted"
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm sm:text-[15px] text-theme-muted leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
