import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Compass, Eye, ShieldCheck, Sparkles } from "lucide-react";
import { PageWrapper } from "@/components/PageWrapper";
import { MagneticButton } from "@/components/MagneticButton";
import { PRINCIPLES, SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us — Devlytics",
  description:
    "Discover the story, mission, vision, and engineering principles behind Devlytics.",
};

export default function AboutPage() {
  return (
    <PageWrapper>
      <section className="relative pt-36 pb-20 sm:pt-44 sm:pb-24 bg-theme-page bg-arch-grid overflow-hidden">
        <div
          className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[680px] h-[360px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(22,139,255,0.2)_0%,transparent_72%)] animate-pulse-glow"
          style={{ opacity: "var(--orb-opacity)" }}
        />
        <div className="relative site-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#168BFF]">
              <Sparkles className="w-3.5 h-3.5" />
              02 — About Devlytics
            </span>

            <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-theme-main leading-[1.06]">
              Building Intelligent{" "}
              <span className="text-hero-gradient">Digital Solutions.</span>
            </h1>

            <p className="text-base sm:text-lg text-theme-muted leading-relaxed max-w-2xl">
              Devlytics is a modern digital technology and innovation studio
              focused on clarity, craftsmanship, and measurable engineering. We
              partner with ambitious founders and organizations to turn complex
              ideas into software, intelligent automation, and data-driven
              products.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <MagneticButton href="/services" variant="primary">
                Explore Services
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton href="/contact" variant="secondary">
                Let&apos;s Talk
              </MagneticButton>
            </div>
          </div>

          {/* Pure transparent static swirl logo — ZERO background, ZERO ring, ZERO disc! */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 sm:w-76 sm:h-76">
              <Image
                src="/images/devlytics-swirl-transparent.webp"
                alt="Devlytics Logo"
                fill
                sizes="304px"
                className="object-contain drop-shadow-[0_18px_38px_rgba(22,139,255,0.22)]"
                preload
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24 bg-theme-alt border-y border-theme">
        <div className="site-container grid grid-cols-1 md:grid-cols-2 gap-6 xl:gap-8">
          <div className="rounded-3xl card-theme p-8 sm:p-10 space-y-4">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#168BFF]/12 text-[#168BFF]">
              <Compass className="w-5 h-5" />
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-theme-main">
              Our Mission
            </h2>
            <p className="text-sm sm:text-base text-theme-muted leading-relaxed">
              To engineer reliable, intuitive, and intelligent digital systems
              that help businesses move faster—combining thoughtful design,
              strong architecture, and honest collaboration.
            </p>
          </div>

          <div className="rounded-3xl card-theme p-8 sm:p-10 space-y-4">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#168BFF]/12 text-[#168BFF]">
              <Eye className="w-5 h-5" />
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-theme-main">
              Our Vision
            </h2>
            <p className="text-sm sm:text-base text-theme-muted leading-relaxed">
              To be recognized globally as a trustworthy technology partner
              where luxury meets intelligence—delivering digital products that
              stand the test of scale, security, and user trust.
            </p>
          </div>
        </div>

        <div className="site-container mt-16">
          <div className="max-w-xl mb-10">
            <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#168BFF] mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              Core Values
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-theme-main">
              What defines how we work.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRINCIPLES.map((p) => (
              <div key={p.index} className="rounded-3xl card-theme p-7">
                <span className="font-mono-tech text-xs tracking-[0.2em] text-[#168BFF]">
                  {p.index}
                </span>
                <h3 className="font-display text-xl font-semibold text-theme-main mt-4 mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-theme-muted leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 bg-theme-page text-center px-5 overflow-hidden">
        <p className="font-mono-tech text-xs uppercase tracking-[0.28em] text-[#168BFF] mb-4">
          {SITE_CONFIG.tagline}
        </p>
        <h2 className="font-display text-3xl sm:text-5xl font-semibold text-theme-main max-w-3xl mx-auto leading-tight">
          {SITE_CONFIG.slogan}
        </h2>
      </section>
    </PageWrapper>
  );
}
