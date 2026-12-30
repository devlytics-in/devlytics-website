"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, SunMedium, X, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useTheme } from "./ThemeProvider";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      suppressHydrationWarning
      style={scrolled ? { backgroundColor: "var(--bg-header)" } : undefined}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "py-3 backdrop-blur-md border-b border-theme shadow-sm"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="site-container flex items-center justify-between gap-4">
        <Link href="/" aria-label="Devlytics Home">
          <BrandLogo size="sm" />
        </Link>

        {/* Desktop navigation */}
        <nav
          style={{ backgroundColor: "var(--nav-pill-bg)" }}
          className="hidden lg:flex items-center gap-1 rounded-full px-2 py-1.5 border border-theme"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 xl:px-5 py-1.5 text-[13px] xl:text-sm font-medium rounded-full transition-colors duration-200 ${
                  active ? "text-theme-main" : "text-theme-muted hover:text-theme-main"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#168BFF]/15 border border-[#168BFF]/45"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to Full White theme" : "Switch to Full Black theme"
            }
            title={
              theme === "dark" ? "Theme: Black (Click for White)" : "Theme: White (Click for Black)"
            }
            className="inline-flex items-center gap-1.5 rounded-full h-9 px-3 chip-theme hover:border-[#168BFF]/60 transition-all text-xs"
          >
            {theme === "dark" ? (
              <>
                <SunMedium className="w-3.5 h-3.5 text-[#168BFF]" />
                <span className="hidden xl:inline font-mono-tech text-[10px] tracking-wider uppercase">
                  White
                </span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#087EFF]" />
                <span className="hidden xl:inline font-mono-tech text-[10px] tracking-wider uppercase">
                  Black
                </span>
              </>
            )}
          </button>

          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium bg-gradient-to-r from-[#168BFF] to-[#087EFF] text-white shadow-[0_0_20px_rgba(22,139,255,0.3)] hover:shadow-[0_0_30px_rgba(22,139,255,0.5)] transition-all"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full chip-theme text-theme-main"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden mx-4 mt-3 rounded-2xl card-theme p-4 shadow-2xl"
          >
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#168BFF]/15 text-[#168BFF] border border-[#168BFF]/35"
                        : "text-theme-soft hover:text-theme-main hover:bg-[#168BFF]/10"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium bg-gradient-to-r from-[#168BFF] to-[#087EFF] text-white"
              >
                Start a Project
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
