"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  ListChecks,
  MessageSquare,
  PenTool,
  Rocket,
} from "lucide-react";
import { PROCESS_STEPS } from "@/lib/site-config";

const STEP_ICONS = [MessageSquare, ListChecks, PenTool, Code2, Rocket];

export function ProcessTimeline() {
  return (
    <section
      id="process"
      className="relative py-20 sm:py-24 lg:py-28 bg-theme-alt border-y border-theme"
    >
      <div className="site-container">
        {/* Clean Executive Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-theme">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#168BFF]">
              How We Work
            </span>
            <h2
              className="font-display font-semibold text-theme-main tracking-[-0.025em] leading-[1.08]"
              style={{ fontSize: "clamp(1.9rem, 3.4vw, 3.1rem)" }}
            >
              From idea to launch,{" "}
              <span className="text-hero-gradient">made simple.</span>
            </h2>
            <p className="text-sm sm:text-base text-theme-muted leading-relaxed">
              Five clear steps from your first message to a live product—so you
              always know what we&apos;re working on and what comes next.
            </p>
          </div>

          <Link
            href="/contact#enquiry"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#168BFF] hover:opacity-80 transition-opacity shrink-0"
          >
            Start with Step 01
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Clean 5-Column Grid — Every step readable at a single glance */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-5 pt-12">
          {PROCESS_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx] || MessageSquare;
            return (
              <motion.article
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col h-full rounded-2xl card-theme shadow-none p-6 hover:border-[#168BFF]/55 transition-colors duration-200"
              >
                {/* Top accent bar */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-6 right-6 h-[2px] rounded-full bg-[#168BFF]/20 group-hover:bg-[#168BFF] transition-colors duration-200"
                />

                {/* Step Number & Icon */}
                <div className="flex items-center justify-between mb-6 pt-1">
                  <span className="font-mono-tech text-xs font-semibold tracking-[0.18em] text-[#168BFF]">
                    {item.step}
                  </span>
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#168BFF]/10 text-[#168BFF] border border-[#168BFF]/20">
                    <Icon className="w-4 h-4" />
                  </span>
                </div>

                {/* Title & Clear Description */}
                <h3 className="font-display text-xl font-semibold text-theme-main tracking-tight mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-theme-muted leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Pinned Bottom Deliverable Summary */}
                <div className="mt-auto pt-5 border-t border-theme flex flex-col gap-1">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-theme-muted">
                    You get
                  </span>
                  <span className="text-sm font-medium text-theme-main">
                    {item.tagline}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Simple Bottom CTA Row */}
        <div className="mt-10 pt-8 border-t border-theme flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-theme-muted">
            Clear milestones, regular preview links, and no hidden surprises.
          </p>
          <Link
            href="/contact#enquiry"
            className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium bg-[#168BFF] text-white hover:bg-[#087EFF] transition-colors shrink-0"
          >
            Start a Project
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
