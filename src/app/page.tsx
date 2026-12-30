"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ParticleCanvas } from "@/components/ParticleCanvas";
import { MagneticButton } from "@/components/MagneticButton";
import { ServiceCard3D } from "@/components/ServiceCard3D";
import { InnovationGlobe } from "@/components/InnovationGlobe";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { FAQSection } from "@/components/FAQSection";
import { SmartEnquiry } from "@/components/SmartEnquiry";
import { ViewportAnim } from "@/components/ViewportAnim";
import { PRINCIPLES, SERVICES, SITE_CONFIG } from "@/lib/site-config";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. CLEAN FIRST HERO — Centerpiece Metallic Logo + Particles + Headline + CTAs */}
      <section className="relative min-h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden bg-theme-page bg-arch-grid pt-24 pb-16 px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <div
          className="pointer-events-none absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,960px)] h-[min(92vw,960px)] rounded-full bg-[radial-gradient(circle,rgba(22,139,255,0.22)_0%,rgba(8,126,255,0.06)_42%,transparent_72%)] animate-pulse-glow"
          style={{ opacity: "var(--orb-opacity)" }}
        />

        {/* Subtle animated blue constellation particles */}
        <ParticleCanvas />

        <div className="relative z-10 site-container text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2 mb-7 chip-theme"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#168BFF] shadow-[0_0_10px_#168BFF]" />
            <span className="font-mono-tech text-[10px] sm:text-xs uppercase tracking-[0.24em] text-theme-soft">
              {SITE_CONFIG.tagline}
            </span>
          </motion.div>

          {/* Pure transparent static swirl logo — ZERO background, ZERO ring, ZERO disc! */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-8 flex items-center justify-center"
          >
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 lg:w-52 lg:h-52 xl:w-56 xl:h-56">
              <Image
                src="/images/devlytics-swirl-transparent.webp"
                alt="Devlytics Logo"
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 640px) 144px, (max-width: 1024px) 176px, 224px"
                className="object-contain drop-shadow-[0_14px_32px_rgba(22,139,255,0.22)]"
              />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-semibold tracking-[-0.035em] leading-[1.02] text-theme-main"
            style={{ fontSize: "clamp(2.45rem, 6.2vw, 6.25rem)" }}
          >
            {SITE_CONFIG.heroHeadline}
            <br />
            <span className="text-hero-gradient">{SITE_CONFIG.heroHeadlineAccent}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="mt-6 max-w-3xl text-sm sm:text-lg lg:text-xl text-theme-muted leading-relaxed text-balance"
          >
            {SITE_CONFIG.heroSubtitle.replace("next-generation", "next\u2011generation")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton href="/services" variant="primary" className="px-7 py-3.5 text-sm sm:text-[15px]">
              Explore Services
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton href="/contact" variant="secondary" className="px-7 py-3.5 text-sm sm:text-[15px]">
              Contact Us
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.7 }}
            className="mt-11 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] xl:text-xs font-mono-tech uppercase tracking-[0.18em] text-theme-muted w-full"
          >
            <span>Web &amp; SaaS</span>
            <span className="text-[#168BFF]">•</span>
            <span>Software Engineering</span>
            <span className="text-[#168BFF]">•</span>
            <span>AI &amp; Automation</span>
            <span className="text-[#168BFF]">•</span>
            <span>Data Analytics</span>
            <span className="text-[#168BFF]">•</span>
            <span>Mobile Apps</span>
            <span className="text-[#168BFF]">•</span>
            <span>Digital Growth</span>
          </motion.div>
        </div>

        <motion.a
          href="#services"
          aria-label="Scroll to services"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center gap-0.5 text-theme-muted hover:text-[#168BFF] transition-colors"
        >
          <span className="font-mono-tech text-[9px] uppercase tracking-[0.26em]">
            Scroll
          </span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </motion.a>
      </section>

      {/* 2. SIX SERVICES — Interactive 3D Icon Cards */}
      <section
        id="services"
        className="relative py-16 sm:py-20 lg:py-24 bg-theme-page border-t border-theme overflow-hidden"
      >
        <ViewportAnim className="pointer-events-none absolute top-20 left-0 w-[480px] h-[480px]">
          <div
            className="w-full h-full rounded-full bg-[radial-gradient(circle,rgba(22,139,255,0.16)_0%,transparent_70%)] animate-orb-drift"
            style={{ opacity: "var(--orb-opacity)" }}
          />
        </ViewportAnim>

        <div className="relative site-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55 }}
              className="max-w-2xl"
            >
              <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#168BFF] mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Six Core Capabilities
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-theme-main leading-[1.08]">
                Engineered solutions for{" "}
                <span className="text-hero-gradient">modern growth.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-theme-muted leading-relaxed">
                From bespoke SaaS architecture to intelligent automation and data
                clarity—six focused disciplines delivered with precision.
              </p>
            </motion.div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#168BFF] hover:opacity-80 transition-opacity shrink-0"
            >
              View full capabilities
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
            {SERVICES.map((service, index) => (
              <ServiceCard3D key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. DIGITAL INNOVATION GLOBE — Exact Pic 2 Metallic Globe */}
      <InnovationGlobe />

      {/* 4. PROJECT SHOWCASE */}
      <ProjectShowcase />

      {/* 5. WORKING PROCESS */}
      <ProcessTimeline />

      {/* 6. BRAND STANDARDS */}
      <section className="relative py-16 sm:py-20 lg:py-24 bg-theme-page overflow-hidden">
        <div className="site-container">
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#168BFF] mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              Brand Standards
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-theme-main leading-[1.08]">
              Luxury meets <span className="text-[#168BFF]">intelligence.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-theme-muted leading-relaxed">
              Four principles guiding every interface, system, and partnership at
              Devlytics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRINCIPLES.map((p, idx) => (
              <motion.div
                key={p.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-3xl card-theme p-7 flex flex-col justify-between hover:border-[#168BFF]/55 transition-all"
              >
                <span className="font-mono-tech text-xs tracking-[0.22em] text-[#168BFF] mb-6">
                  {p.index}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-theme-main mb-2.5">
                    {p.title}
                  </h3>
                  <p className="text-sm text-theme-muted leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SMART PROJECT ENQUIRY */}
      <section className="relative py-16 sm:py-20 lg:py-24 bg-theme-page bg-arch-grid border-t border-theme overflow-hidden">
        <ViewportAnim className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px]">
          <div
            className="w-full h-full rounded-full bg-[radial-gradient(ellipse_at_center,rgba(22,139,255,0.18)_0%,transparent_70%)] animate-pulse-glow"
            style={{ opacity: "var(--orb-opacity)" }}
          />
        </ViewportAnim>
        <div className="relative site-container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-theme-main leading-[1.08]">
              Ready to Build{" "}
              <span className="text-hero-gradient">Something Great?</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-theme-muted leading-relaxed">
              Let&apos;s turn your vision into reality. Select your services and
              share your project brief below—or open the interactive Assistant in
              the bottom corner.
            </p>
          </div>
          <SmartEnquiry />
        </div>
      </section>

      {/* 8. FAQ */}
      <FAQSection />
    </div>
  );
}
