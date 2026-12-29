import type { Metadata } from "next";
import { Globe2, Mail, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { PageWrapper } from "@/components/PageWrapper";
import { SmartEnquiry } from "@/components/SmartEnquiry";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us — Devlytics",
  description:
    "Start a project with Devlytics. Select your required services and submit a smart project enquiry.",
};

export default function ContactPage() {
  return (
    <PageWrapper>
      <section className="relative pt-36 pb-16 sm:pt-44 sm:pb-20 bg-theme-page bg-arch-grid overflow-hidden">
        <div
          className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[720px] h-[340px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(22,139,255,0.2)_0%,transparent_72%)] animate-pulse-glow"
          style={{ opacity: "var(--orb-opacity)" }}
        />
        <div className="relative site-container text-center space-y-5">
          <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#168BFF]">
            <Sparkles className="w-3.5 h-3.5" />
            06 — Contact Us
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-theme-main leading-[1.06]">
            Let&apos;s turn your vision{" "}
            <span className="text-hero-gradient">into reality.</span>
          </h1>
          <p className="text-base sm:text-lg text-theme-muted leading-relaxed max-w-2xl mx-auto">
            Reach out directly via email or complete the Smart Project Enquiry
            below for a structured project response.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-theme-page">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12">
          <div className="lg:col-span-4 space-y-4">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="block rounded-3xl card-theme p-6 hover:border-[#168BFF]/60 transition-all"
            >
              <Mail className="w-5 h-5 text-[#168BFF] mb-3" />
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-theme-muted mb-1">
                Business Email
              </p>
              <p className="font-display text-lg font-medium text-theme-main break-all">
                {SITE_CONFIG.email}
              </p>
            </a>

            <div className="rounded-3xl card-theme p-6">
              <MessageCircle className="w-5 h-5 text-emerald-500 mb-3" />
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-theme-muted mb-1">
                WhatsApp Integration
              </p>
              <p className="text-sm text-theme-muted leading-relaxed">
                {SITE_CONFIG.whatsappNumber
                  ? `Connected: +${SITE_CONFIG.whatsappNumber}`
                  : "Instant chat coming soon — please email us or submit the project enquiry form for a direct reply."}
              </p>
            </div>

            <div className="rounded-3xl card-theme p-6">
              <Globe2 className="w-5 h-5 text-[#168BFF] mb-3" />
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-theme-muted mb-1">
                Global Collaboration
              </p>
              <p className="text-sm text-theme-muted leading-relaxed">
                Async-friendly workflows coordinated across IST, Gulf, EU, UK,
                US, and APAC time zones.
              </p>
            </div>

            <div className="rounded-3xl card-theme p-6">
              <ShieldCheck className="w-5 h-5 text-[#168BFF] mb-3" />
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-theme-muted mb-1">
                Confidentiality
              </p>
              <p className="text-sm text-theme-muted leading-relaxed">
                Every enquiry stays private. NDA available upon request before
                technical discovery.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <SmartEnquiry compact />
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
