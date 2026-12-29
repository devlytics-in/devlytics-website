"use client";

import { useState } from "react";
import { Briefcase, CheckCircle2, Mail, Send } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

const TRACKS = [
  {
    title: "Full-Stack Web Engineering",
    type: "Project / Collaboration",
    skills: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    note: "Build high-craft web applications, SaaS dashboards, and APIs.",
  },
  {
    title: "AI & Automation Engineering",
    type: "Project / Internship Track",
    skills: ["Python", "LLM APIs", "Workflow Automation", "Data Pipelines"],
    note: "Explore practical copilots, document flows, and smart assistants.",
  },
  {
    title: "UI/UX & Motion Design",
    type: "Project / Collaboration",
    skills: ["Figma", "Design Systems", "Responsive UI", "Micro-Interactions"],
    note: "Craft calm, trustworthy luxury interfaces for modern brands.",
  },
  {
    title: "Data Analytics & BI",
    type: "Internship / Talent Network",
    skills: ["SQL", "Python", "Data Cleaning", "Visualization"],
    note: "Turn operational datasets into clear executive dashboards.",
  },
];

export function CareersForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [track, setTrack] = useState(TRACKS[0].title);
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [note, setNote] = useState("");
  const [ready, setReady] = useState(false);

  const bodyText = `Devlytics Talent / Internship Application\n\nName: ${name}\nEmail: ${email}\nTrack: ${track}\nPortfolio / GitHub: ${
    portfolioUrl || "Not provided"
  }\n\nNote:\n${note}`;

  const mailto = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `Careers — ${track} (${name})`
  )}&body=${encodeURIComponent(bodyText)}`;

  return (
    <div className="site-container">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {TRACKS.map((t) => (
          <div
            key={t.title}
            className="rounded-3xl card-theme p-7 flex flex-col justify-between hover:border-[#168BFF]/55 transition-all"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#168BFF]">
                  <Briefcase className="w-3.5 h-3.5" />
                  {t.type}
                </span>
              </div>
              <h2 className="font-display text-xl font-semibold text-theme-main mb-2">
                {t.title}
              </h2>
              <p className="text-sm text-theme-muted leading-relaxed mb-5">
                {t.note}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-theme">
              {t.skills.map((s) => (
                <span key={s} className="text-xs px-2.5 py-1 rounded-full chip-theme">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-3xl mx-auto rounded-3xl card-theme p-7 sm:p-10">
        {ready ? (
          <div className="text-center py-6 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#168BFF] mx-auto" />
            <h3 className="font-display text-2xl font-semibold text-theme-main">
              Application draft ready
            </h3>
            <p className="text-sm text-theme-muted max-w-md mx-auto">
              Send your prepared application directly to {SITE_CONFIG.email}.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <a
                href={mailto}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium bg-gradient-to-r from-[#168BFF] to-[#087EFF] text-white"
              >
                <Mail className="w-4 h-4" />
                Send via Email
              </a>
              <button
                type="button"
                onClick={() => setReady(false)}
                className="px-4 py-2 text-sm text-theme-muted hover:text-theme-main"
              >
                Edit
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setReady(true);
            }}
            className="space-y-5"
          >
            <div>
              <h3 className="font-display text-2xl font-semibold text-theme-main">
                Join the Devlytics Talent Network
              </h3>
              <p className="text-sm text-theme-muted mt-1">
                Share your links and what you love building.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name *"
                className="rounded-xl input-theme px-4 py-3 text-sm"
              />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address *"
                className="rounded-xl input-theme px-4 py-3 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <select
                value={track}
                onChange={(e) => setTrack(e.target.value)}
                className="rounded-xl input-theme px-4 py-3 text-sm"
              >
                {TRACKS.map((t) => (
                  <option key={t.title} value={t.title}>
                    {t.title}
                  </option>
                ))}
              </select>
              <input
                value={portfolioUrl}
                onChange={(e) => setPortfolioUrl(e.target.value)}
                placeholder="GitHub / Portfolio / LinkedIn URL"
                className="rounded-xl input-theme px-4 py-3 text-sm"
              />
            </div>

            <textarea
              rows={4}
              required
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Tell us about a real project you built or what you'd like to learn..."
              className="w-full rounded-xl input-theme px-4 py-3 text-sm resize-none"
            />

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium bg-gradient-to-r from-[#168BFF] to-[#087EFF] text-white shadow-[0_0_24px_rgba(22,139,255,0.35)]"
            >
              <Send className="w-4 h-4" />
              Prepare Application
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
