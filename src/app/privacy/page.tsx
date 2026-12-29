import type { Metadata } from "next";
import { PageWrapper } from "@/components/PageWrapper";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy — Devlytics",
  description: "Privacy Policy for Devlytics.",
};

export default function PrivacyPage() {
  return (
    <PageWrapper>
      <section className="pt-36 pb-24 bg-theme-page min-h-[80vh]">
        <div className="site-container">
          <div className="max-w-4xl space-y-6 text-theme-soft">
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#168BFF]">
            Legal
          </p>
          <h1 className="font-display text-4xl font-semibold text-theme-main">
            Privacy Policy
          </h1>
          <p className="text-sm text-theme-muted">Last updated: December 2026</p>

          <div className="space-y-5 text-sm sm:text-base leading-relaxed text-theme-muted">
            <p>
              {SITE_CONFIG.name} respects your privacy. This website is designed
              to minimize data collection while enabling clear project enquiries.
            </p>
            <h2 className="font-display text-xl font-semibold text-theme-main pt-2">
              1. Information You Share
            </h2>
            <p>
              When you use the Smart Project Enquiry form, AI Project Assistant,
              or Careers form, your entries are formatted directly in your
              browser so you can review, copy, or send them via your email app
              to <span className="text-theme-main">{SITE_CONFIG.email}</span>.
            </p>
            <h2 className="font-display text-xl font-semibold text-theme-main pt-2">
              2. Local Preferences
            </h2>
            <p>
              Theme mode (Full Black / Full White) and intro loader state are
              stored solely in your browser&apos;s local/session storage.
            </p>
            <h2 className="font-display text-xl font-semibold text-theme-main pt-2">
              3. Confidentiality &amp; Contact
            </h2>
            <p>
              Project briefs sent by email are kept confidential and used only
              to respond to your enquiry. For privacy questions, contact{" "}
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
