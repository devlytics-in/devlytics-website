import type { Metadata } from "next";
import { PageWrapper } from "@/components/PageWrapper";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms & Conditions — Devlytics",
  description: "Terms and Conditions for Devlytics.",
};

export default function TermsPage() {
  return (
    <PageWrapper>
      <section className="pt-36 pb-24 bg-theme-page min-h-[80vh]">
        <div className="site-container">
          <div className="max-w-4xl space-y-6 text-theme-soft">
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#168BFF]">
            Legal
          </p>
          <h1 className="font-display text-4xl font-semibold text-theme-main">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-theme-muted">Last updated: December 2026</p>

          <div className="space-y-5 text-sm sm:text-base leading-relaxed text-theme-muted">
            <p>
              By accessing the {SITE_CONFIG.name} website, you agree to use its
              content responsibly and lawfully.
            </p>
            <h2 className="font-display text-xl font-semibold text-theme-main pt-2">
              1. Brand &amp; Intellectual Property
            </h2>
            <p>
              The {SITE_CONFIG.name} name, emblem, design system, copy, and
              original visual assets presented on this site belong to{" "}
              {SITE_CONFIG.name} unless otherwise noted.
            </p>
            <h2 className="font-display text-xl font-semibold text-theme-main pt-2">
              2. Project Enquiries &amp; Proposals
            </h2>
            <p>
              Submitting a brief or using the Project Assistant does not create
              a binding agreement. Formal scope, timelines, IP ownership, and
              pricing are governed exclusively by signed project proposals.
            </p>
            <h2 className="font-display text-xl font-semibold text-theme-main pt-2">
              3. Contact
            </h2>
            <p>
              Questions regarding these terms may be sent to{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-[#168BFF] hover:underline"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
