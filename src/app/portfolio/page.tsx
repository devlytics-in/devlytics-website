import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { PageWrapper } from "@/components/PageWrapper";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { MagneticButton } from "@/components/MagneticButton";

export const metadata: Metadata = {
  title: "Portfolio — Devlytics",
  description:
    "Explore genuine Devlytics engineering builds and R&D projects across SaaS, AI, Data Analytics, and Interactive 3D.",
};

export default function PortfolioPage() {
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
            04 — Portfolio
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-theme-main leading-[1.06]">
            Authentic builds.{" "}
            <span className="text-hero-gradient">Transparent craft.</span>
          </h1>
          <p className="text-base sm:text-lg text-theme-muted leading-relaxed max-w-2xl mx-auto">
            Click any project below to inspect the challenge, architectural
            approach, engineering highlights, and stack.
          </p>
        </div>
      </section>

      <ProjectShowcase showHeader={false} />

      <section className="py-20 bg-theme-alt border-t border-theme text-center px-5">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-theme-main mb-4">
          Ready to build your flagship product?
        </h2>
        <p className="text-sm sm:text-base text-theme-muted max-w-xl mx-auto mb-8">
          Share your goals and let&apos;s architect something built to last.
        </p>
        <MagneticButton href="/contact#enquiry" variant="primary">
          Start a Project
        </MagneticButton>
      </section>
    </PageWrapper>
  );
}
