"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Layers, X } from "lucide-react";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/lib/site-config";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Web & SaaS",
  "AI & Automation",
  "Data Analytics",
  "3D & Interactive",
];

function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#06090F] border-b border-theme sheen-overlay media-contain">
      <Image
        src={project.accentImage}
        alt={project.title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover opacity-65 animate-kenburns-alt"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#06090F] via-[#06090F]/45 to-[#06090F]/30 pointer-events-none" />

      <div className="absolute inset-4 rounded-xl border border-white/15 bg-[#06090F]/82 p-3.5 flex flex-col justify-between shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-white/30" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-[#168BFF]" />
          </div>
          <span className="font-mono-tech text-[9px] uppercase tracking-[0.18em] text-[#6AB8FF]">
            {project.category}
          </span>
        </div>

        {project.visualType === "saas" && (
          <div className="grid grid-cols-3 gap-2 mt-3">
            {[0, 1, 2].map((col) => (
              <div
                key={col}
                className="rounded-lg bg-white/[0.04] border border-white/[0.08] p-2 space-y-1.5"
              >
                <div className="h-1.5 w-10 rounded-full bg-[#168BFF]/65" />
                <div className="h-2.5 w-full rounded bg-white/[0.09]" />
                <div className="h-2.5 w-4/5 rounded bg-white/[0.06]" />
              </div>
            ))}
          </div>
        )}
        {project.visualType === "arch3d" && (
          <div className="mt-3 flex items-end justify-center gap-2 h-14">
            <div className="w-10 h-10 rounded-t-md border border-[#C7D0DB]/30 bg-gradient-to-t from-[#168BFF]/25 to-white/10" />
            <div className="w-14 h-14 rounded-t-md border border-[#168BFF]/55 bg-gradient-to-t from-[#168BFF]/35 to-white/15" />
            <div className="w-12 h-8 rounded-t-md border border-[#C7D0DB]/25 bg-gradient-to-t from-[#168BFF]/20 to-white/10" />
          </div>
        )}
        {(project.visualType === "ai-data" || project.visualType === "market") && (
          <div className="mt-3 flex items-end gap-1.5 h-12 px-1">
            {[35, 58, 44, 72, 65, 88, 76, 94].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t-sm ${
                  i >= 5 ? "bg-gradient-to-t from-[#087EFF] to-[#6AB8FF]" : "bg-white/20"
                }`}
              />
            ))}
          </div>
        )}
        {(project.visualType === "aura" || project.visualType === "automation") && (
          <div className="mt-3 flex items-center justify-center gap-3 h-12">
            <span className="h-2.5 w-16 rounded-full bg-white/15 border border-white/15" />
            <span className="w-8 h-8 rounded-full border border-[#168BFF]/70 bg-[#168BFF]/20 shadow-[0_0_20px_rgba(22,139,255,0.45)]" />
            <span className="h-2.5 w-12 rounded-full bg-[#168BFF]/30 border border-[#168BFF]/40" />
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectShowcase({ showHeader = true }: { showHeader?: boolean }) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { rootMargin: "140px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      ref={sectionRef}
      id="projects"
      data-anim={inView ? "running" : "paused"}
      className="relative py-16 sm:py-20 lg:py-24 bg-theme-page bg-arch-grid"
    >
      <div className="site-container">
        {showHeader && (
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#168BFF] mb-3">
                <Layers className="w-3.5 h-3.5" />
                Selected Builds &amp; R&amp;D
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-theme-main leading-[1.08]">
                Real engineering. <span className="text-[#168BFF]">Zero hype.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-theme-muted leading-relaxed">
                Every showcase below reflects genuine Devlytics builds and internal
                R&amp;D architectures—no fabricated client logos or inflated numbers.
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-all border ${
                  active
                    ? "bg-[#168BFF] text-white border-[#168BFF] shadow-md"
                    : "chip-theme hover:border-[#168BFF]/55 hover:text-[#168BFF]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setSelected(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(project);
                  }
                }}
                data-cursor="hover"
                className="group flex flex-col rounded-3xl overflow-hidden card-theme hover:border-[#168BFF]/55 transition-all duration-300"
              >
                <ProjectVisualPreview project={project} />

                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#168BFF]">
                      {project.stage}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-theme-muted transition-transform duration-300 group-hover:text-[#168BFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-theme-main tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-theme-muted mt-0.5 mb-3">
                    {project.subtitle}
                  </p>
                  <p className="text-sm text-theme-muted leading-relaxed mb-5">
                    {project.summary}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-4 border-t border-theme">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] px-2.5 py-1 rounded-full chip-theme"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl card-theme shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close case study"
                className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/70 border border-white/20 text-white hover:border-[#168BFF]"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative h-44 w-full overflow-hidden bg-[#06090F] border-b border-theme sheen-overlay">
                <Image
                  src={selected.accentImage}
                  alt={selected.title}
                  fill
                  className="object-cover opacity-75 animate-kenburns"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
                <div className="absolute bottom-4 left-6 right-12">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#6AB8FF]">
                    {selected.stage} • {selected.category}
                  </span>
                  <h3
                    id="case-study-title"
                    className="font-display text-2xl sm:text-3xl font-semibold text-white mt-0.5"
                  >
                    {selected.title}
                  </h3>
                  <p className="text-sm text-[#C7D0DB]">{selected.subtitle}</p>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl chip-theme p-4">
                    <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#168BFF] mb-2">
                      Challenge
                    </h4>
                    <p className="text-sm text-theme-soft leading-relaxed">
                      {selected.problem}
                    </p>
                  </div>
                  <div className="rounded-2xl chip-theme p-4">
                    <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#168BFF] mb-2">
                      Approach
                    </h4>
                    <p className="text-sm text-theme-soft leading-relaxed">
                      {selected.solution}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-theme-muted mb-3">
                    Key Engineering Highlights
                  </h4>
                  <ul className="space-y-2">
                    {selected.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-theme-main">
                        <CheckCircle2 className="w-4 h-4 text-[#168BFF] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selected.stack.map((s) => (
                    <span
                      key={s}
                      className="text-xs px-3 py-1 rounded-full bg-[#168BFF]/12 border border-[#168BFF]/30 text-[#168BFF]"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-theme flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-theme-muted">
                    Want something similar built for your team?
                  </span>
                  <Link
                    href="/contact"
                    onClick={() => setSelected(null)}
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium bg-gradient-to-r from-[#168BFF] to-[#087EFF] text-white"
                  >
                    Discuss a Similar Build
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
