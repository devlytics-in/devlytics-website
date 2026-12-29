import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { PageWrapper } from "@/components/PageWrapper";
import { MagneticButton } from "@/components/MagneticButton";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { ViewportAnim } from "@/components/ViewportAnim";
import { SERVICES } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Services — Devlytics",
  description:
    "Explore Devlytics' six core services: Web Development, Software Development, AI & Automation, Data Analytics, Mobile App Development, and Digital Marketing.",
};

export default function ServicesPage() {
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
            03 — Our Services
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-theme-main leading-[1.06]">
            Six disciplines.{" "}
            <span className="text-hero-gradient">One unified standard.</span>
          </h1>
          <p className="text-base sm:text-lg text-theme-muted leading-relaxed max-w-2xl mx-auto">
            Technology that moves your business forward—engineered for clarity,
            performance, and real operational impact.
          </p>
        </div>
      </section>

      <section className="bg-theme-page py-12 sm:py-20">
        <div className="site-container space-y-20 sm:space-y-24">
          {SERVICES.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div
                  className={`lg:col-span-6 ${reversed ? "lg:order-2" : "lg:order-1"}`}
                >
                  <ViewportAnim>
                    <div className="relative aspect-[3/2] w-full rounded-3xl overflow-hidden bg-[#071225] border border-theme shadow-[0_24px_60px_rgba(0,0,0,0.22)] sheen-overlay scanner-overlay media-contain">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className={`object-cover ${
                          idx % 2 === 0 ? "animate-kenburns" : "animate-kenburns-alt"
                        }`}
                        style={{ animationDelay: `${idx * -1.1}s` }}
                      />
                      <span className="absolute top-5 left-5 z-20 px-3 py-1 rounded-full font-mono-tech text-xs tracking-[0.2em] text-[#E4EBF4] bg-black/78 border border-white/15">
                        {service.index}
                      </span>
                    </div>
                  </ViewportAnim>
                </div>

                <div
                  className={`lg:col-span-6 space-y-5 ${
                    reversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#168BFF]">
                    {service.shortTag}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-theme-main tracking-tight">
                    {service.title}
                  </h2>
                  <p className="text-sm sm:text-base text-theme-muted leading-relaxed">
                    {service.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {service.capabilities.map((cap) => (
                      <div
                        key={cap}
                        className="flex items-center gap-2.5 rounded-xl chip-theme px-3.5 py-2.5 text-sm text-theme-main"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#168BFF] shrink-0" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {service.stack.map((t) => (
                      <span
                        key={t}
                        className="font-mono-tech text-[11px] px-3 py-1 rounded-full bg-[#168BFF]/12 border border-[#168BFF]/30 text-[#168BFF]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <p className="text-sm text-theme-soft border-l-2 border-[#168BFF] pl-4 py-1 italic">
                    {service.outcome}
                  </p>

                  <div className="pt-2">
                    <MagneticButton href="/contact#enquiry" variant="primary">
                      Start a {service.title.split(" ")[0]} Project
                      <ArrowRight className="w-4 h-4" />
                    </MagneticButton>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ProcessTimeline />
    </PageWrapper>
  );
}
