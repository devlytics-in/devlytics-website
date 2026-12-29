import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { PageWrapper } from "@/components/PageWrapper";
import { CareersForm } from "./CareersForm";

export const metadata: Metadata = {
  title: "Careers — Devlytics",
  description:
    "Explore collaboration and internship tracks and join the Devlytics talent network.",
};

export default function CareersPage() {
  return (
    <PageWrapper>
      <section className="relative pt-36 pb-20 sm:pt-44 sm:pb-24 bg-theme-page bg-arch-grid overflow-hidden">
        <div
          className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[720px] h-[340px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(22,139,255,0.2)_0%,transparent_72%)] animate-pulse-glow"
          style={{ opacity: "var(--orb-opacity)" }}
        />
        <div className="relative site-container text-center space-y-5">
          <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#168BFF]">
            <Sparkles className="w-3.5 h-3.5" />
            05 — Careers &amp; Internships
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-theme-main leading-[1.06]">
            Build with builders{" "}
            <span className="text-hero-gradient">who care deeply.</span>
          </h1>
          <p className="text-base sm:text-lg text-theme-muted leading-relaxed max-w-2xl mx-auto">
            We collaborate with thoughtful engineers, designers, and learners
            across flexible project-based and internship tracks. Join our talent
            network below.
          </p>
        </div>
      </section>

      <section className="py-20 bg-theme-alt border-t border-theme">
        <CareersForm />
      </section>
    </PageWrapper>
  );
}
