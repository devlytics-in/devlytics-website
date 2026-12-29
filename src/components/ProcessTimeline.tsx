"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  Layers,
  PenTool,
  Rocket,
} from "lucide-react";
import { PROCESS_STEPS } from "@/lib/site-config";
import { ViewportAnim } from "./ViewportAnim";

const STEP_ICONS = [Compass, Layers, PenTool, Code2, Rocket];

export function ProcessTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STEPS[activeIndex];
  const ActiveIcon = STEP_ICONS[activeIndex] || Compass;
  const progressPct = ((activeIndex + 1) / PROCESS_STEPS.length) * 100;

  const goPrev = () => setActiveIndex((i) => Math.max(0, i - 1));
  const goNext = () =>
    setActiveIndex((i) => Math.min(PROCESS_STEPS.length - 1, i + 1));

  return (
    <section className="relative py-20 sm:py-24 lg:py-28 bg-theme-alt border-y border-theme overflow-hidden">
      <ViewportAnim className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[340px]">
        <div
          className="w-full h-full rounded-full bg-[radial-gradient(ellipse_at_center,rgba(22,139,255,0.14)_0%,transparent_70%)] animate-pulse-glow"
          style={{ opacity: "var(--orb-opacity)" }}
        />
      </ViewportAnim>

      <div className="relative site-container">
        {/* Executive Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-4xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#168BFF]/30 bg-[#168BFF]/10 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#168BFF]">
              Our Working Process
            </span>
            <h2
              className="font-display font-semibold text-theme-main tracking-[-0.025em] leading-[1.08]"
              style={{ fontSize: "clamp(1.85rem, 3.2vw, 3.25rem)" }}
            >
              Discover <span className="text-[#168BFF]">→</span> Plan{" "}
              <span className="text-[#168BFF]">→</span> Design{" "}
              <span className="text-[#168BFF]">→</span> Develop{" "}
              <span className="text-[#168BFF]">→</span> Deliver.
            </h2>
            <p className="text-sm sm:text-base text-theme-muted leading-relaxed max-w-2xl">
              A disciplined, transparent five-stage delivery model engineered
              for clarity, predictable milestones, and production-grade quality.
            </p>
          </div>

          {/* Phase Counter & Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="rounded-full px-4 py-2 chip-theme font-mono-tech text-xs tracking-[0.18em] text-theme-main">
              <span className="text-[#168BFF] font-semibold">
                {current.step}
              </span>
              <span className="text-theme-muted mx-1.5">/</span>
              <span>0{PROCESS_STEPS.length}</span>
            </div>
            <button
              type="button"
              onClick={goPrev}
              disabled={activeIndex === 0}
              aria-label="Previous phase"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full card-theme text-theme-main hover:border-[#168BFF] disabled:opacity-35 disabled:pointer-events-none transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={activeIndex === PROCESS_STEPS.length - 1}
              aria-label="Next phase"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#168BFF] text-white border border-[#168BFF] hover:bg-[#087EFF] disabled:opacity-35 disabled:pointer-events-none shadow-[0_6px_20px_rgba(22,139,255,0.28)] transition-all"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Connected 5-Stage Horizontal Stepper */}
        <div className="relative mb-8">
          <div className="hidden lg:block absolute top-[26px] left-[8%] right-[8%] h-[2px] bg-[#168BFF]/15 rounded-full" />
          <motion.div
            className="hidden lg:block absolute top-[26px] left-[8%] h-[2px] bg-gradient-to-r from-[#168BFF] via-[#3A9FFF] to-[#6AB8FF] rounded-full"
            animate={{
              width: `${(activeIndex / (PROCESS_STEPS.length - 1)) * 84}%`,
            }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {PROCESS_STEPS.map((item, idx) => {
              const active = idx === activeIndex;
              const past = idx < activeIndex;
              const Icon = STEP_ICONS[idx] || Compass;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative z-10 flex flex-col items-start text-left rounded-2xl p-4 sm:p-5 border transition-all duration-250 ${
                    active
                      ? "bg-[#168BFF] text-white border-[#168BFF] shadow-[0_14px_34px_rgba(22,139,255,0.28)] -translate-y-0.5"
                      : past
                      ? "card-theme border-[#168BFF]/40 hover:border-[#168BFF]"
                      : "card-theme hover:border-[#168BFF]/45 hover:-translate-y-0.5"
                  }`}
                >
                  <div className="w-full flex items-center justify-between mb-3.5">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-full font-mono-tech text-xs font-semibold transition-colors ${
                        active
                          ? "bg-white text-[#087EFF]"
                          : past
                          ? "bg-[#168BFF] text-white"
                          : "bg-[#168BFF]/12 text-[#168BFF] border border-[#168BFF]/25"
                      }`}
                    >
                      {past ? <Check className="w-4 h-4" /> : item.step}
                    </span>
                    <Icon
                      className={`w-4 h-4 transition-colors ${
                        active
                          ? "text-white/85"
                          : past
                          ? "text-[#168BFF]"
                          : "text-theme-muted group-hover:text-[#168BFF]"
                      }`}
                    />
                  </div>
                  <span
                    className={`font-display text-base sm:text-lg font-semibold leading-tight ${
                      active ? "text-white" : "text-theme-main"
                    }`}
                  >
                    {item.title}
                  </span>
                  <span
                    className={`mt-1 text-xs leading-snug line-clamp-1 ${
                      active ? "text-white/85" : "text-theme-muted"
                    }`}
                  >
                    {item.deliverables[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Executive Phase Blueprint Card */}
        <div className="relative rounded-3xl card-theme overflow-hidden">
          {/* Top live progress bar */}
          <div className="h-[3px] w-full bg-[#168BFF]/12">
            <motion.div
              className="h-full bg-gradient-to-r from-[#087EFF] via-[#168BFF] to-[#6AB8FF]"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative p-6 sm:p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
            >
              {/* Subtle corner watermark numeral */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none hidden lg:block absolute right-10 bottom-2 font-display font-bold text-[150px] leading-none text-[#168BFF]/[0.05]"
              >
                {current.step}
              </span>

              {/* Left column: phase narrative */}
              <div className="relative lg:col-span-7 flex flex-col justify-between gap-7">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#168BFF]/12 border border-[#168BFF]/25 text-[#168BFF]">
                      <ActiveIcon className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#168BFF] uppercase">
                        Phase {current.step} of 0{PROCESS_STEPS.length}
                      </p>
                      <p className="font-display text-sm font-semibold text-theme-main">
                        {current.title} Stage
                      </p>
                    </div>
                  </div>

                  <h3 className="font-display text-2xl sm:text-4xl font-semibold text-theme-main tracking-tight leading-[1.12]">
                    {current.tagline}
                  </h3>

                  <p className="text-sm sm:text-base lg:text-[17px] text-theme-muted leading-relaxed max-w-2xl">
                    {current.description}
                  </p>
                </div>

                {/* Actions & step dots */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-theme">
                  <div className="flex items-center gap-2">
                    {PROCESS_STEPS.map((s, i) => (
                      <button
                        key={s.step}
                        type="button"
                        onClick={() => setActiveIndex(i)}
                        aria-label={`Jump to ${s.title}`}
                        className={`h-2 rounded-full transition-all ${
                          i === activeIndex
                            ? "w-8 bg-[#168BFF]"
                            : i < activeIndex
                            ? "w-2 bg-[#168BFF]/55"
                            : "w-2 bg-[#168BFF]/20 hover:bg-[#168BFF]/40"
                        }`}
                      />
                    ))}
                    <span className="ml-2 font-mono-tech text-[11px] text-theme-muted">
                      {Math.round(progressPct)}% complete
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {activeIndex < PROCESS_STEPS.length - 1 ? (
                      <button
                        type="button"
                        onClick={goNext}
                        className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium bg-[#168BFF] text-white hover:bg-[#087EFF] shadow-[0_6px_20px_rgba(22,139,255,0.26)] transition-all"
                      >
                        Next: {PROCESS_STEPS[activeIndex + 1].title}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <Link
                        href="/contact#enquiry"
                        className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium bg-[#168BFF] text-white hover:bg-[#087EFF] shadow-[0_6px_20px_rgba(22,139,255,0.26)] transition-all"
                      >
                        Start a Project
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>

              {/* Right column: structured deliverables panel */}
              <div className="relative lg:col-span-5 rounded-2xl bg-theme-alt border border-theme p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-theme-muted">
                      Key Deliverables
                    </p>
                    <span className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[#168BFF]/12 border border-[#168BFF]/25 text-[#168BFF]">
                      {current.deliverables.length} Outputs
                    </span>
                  </div>

                  <div className="space-y-3">
                    {current.deliverables.map((d, idx) => (
                      <div
                        key={d}
                        className="flex items-center justify-between gap-3 rounded-xl card-theme px-4 py-3.5 shadow-none hover:border-[#168BFF]/50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#168BFF]/14 text-[#168BFF] shrink-0">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <span className="text-sm font-medium text-theme-main">
                            {d}
                          </span>
                        </div>
                        <span className="font-mono-tech text-[10px] text-theme-muted">
                          0{idx + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-theme flex items-center justify-between gap-3 text-xs">
                  <span className="text-theme-muted">
                    Milestone-verified handover
                  </span>
                  <Link
                    href="/contact#enquiry"
                    className="inline-flex items-center gap-1 font-medium text-[#168BFF] hover:opacity-80 transition-opacity"
                  >
                    Discuss scope
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
