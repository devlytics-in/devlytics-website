import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SERVICES, SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-theme-alt border-t border-theme overflow-hidden">
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[220px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(22,139,255,0.14)_0%,transparent_72%)] animate-pulse-glow"
        style={{ opacity: "var(--orb-opacity)" }}
      />

      <div className="relative site-container pt-16 pb-20 sm:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-theme">
          <div className="lg:col-span-4 space-y-5">
            <Link href="/">
              <BrandLogo size="md" showTagline />
            </Link>
            <p className="text-sm text-theme-muted leading-relaxed max-w-sm">
              {SITE_CONFIG.heroSubtitle}
            </p>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-2 text-sm text-theme-main hover:text-[#168BFF] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#168BFF]" />
              <span>{SITE_CONFIG.email}</span>
            </a>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-theme-muted">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/careers", label: "Careers" },
                { href: "/contact", label: "Contact Us" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-theme-soft hover:text-[#168BFF] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-theme-muted">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services#${s.id}`}
                    className="text-theme-soft hover:text-[#168BFF] transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-theme-muted">
              Ready to Build?
            </h3>
            <p className="text-sm text-theme-muted leading-relaxed">
              Let&apos;s turn your vision into resilient software, intelligent data systems,
              and elevated digital experiences.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium bg-gradient-to-r from-[#168BFF] to-[#087EFF] text-white shadow-[0_0_20px_rgba(22,139,255,0.28)] hover:shadow-[0_0_30px_rgba(22,139,255,0.45)] transition-all"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <p className="text-xs text-theme-muted font-mono-tech">
              {SITE_CONFIG.domain}
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-theme-muted">
          <p>
            © {year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#168BFF] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#168BFF] transition-colors">
              Terms &amp; Conditions
            </Link>
            {SITE_CONFIG.socials.linkedin && (
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#168BFF] transition-colors"
              >
                LinkedIn
              </a>
            )}
            <a
              href={SITE_CONFIG.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#168BFF] transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
