"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { usePathname } from "next/navigation";

// Module-level flag: plays on every fresh website open / refresh (F5),
// and skips replay during internal navbar page switches.
let introPlayed = false;

export function IntroLoader() {
  const pathname = usePathname();
  const [show, setShow] = useState(() => pathname === "/" && !introPlayed);

  useEffect(() => {
    introPlayed = true;
    if (!show) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setShow(false), reduce ? 0 : 1000);
    return () => window.clearTimeout(timer);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="devlytics-loader"
          suppressHydrationWarning
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[10000] h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-center bg-[#000000] px-6 select-none"
          aria-label="Loading Devlytics"
        >
          {/* Full-screen dynamic electric-blue ambient glow & radial grid (inset-0 avoids mobile-extension positioning shifts) */}
          <div
            aria-hidden="true"
            suppressHydrationWarning
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 48%, rgba(22,139,255,0.24) 0%, rgba(8,126,255,0.08) 32%, transparent 66%)",
            }}
          />
          <div
            aria-hidden="true"
            suppressHydrationWarning
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
              backgroundSize: "clamp(48px, 6vw, 96px) clamp(48px, 6vw, 96px)",
              WebkitMaskImage:
                "radial-gradient(ellipse 75% 75% at 50% 50%, #000 30%, transparent 95%)",
              maskImage:
                "radial-gradient(ellipse 75% 75% at 50% 50%, #000 30%, transparent 95%)",
            }}
          />

          {/* Centerpiece Logo Stack — fluidly scaled for mobile, tablet, laptop & big screens */}
          <div className="relative z-10 flex flex-col items-center justify-center w-full">
            {/* Swirl logo: starts slightly cross (-34deg), smoothly twists straight (0deg) and locks still */}
            <motion.div
              initial={{ rotate: -34, scale: 0.84, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
              className="relative mb-5 sm:mb-7 will-change-transform"
              style={{
                width: "clamp(6.75rem, 21vmin, 13rem)",
                height: "clamp(6.75rem, 21vmin, 13rem)",
              }}
            >
              <Image
                src="/images/devlytics-swirl-transparent.webp"
                alt="Devlytics Logo"
                fill
                sizes="(max-width: 640px) 136px, (max-width: 1024px) 176px, 208px"
                className="object-contain drop-shadow-[0_14px_34px_rgba(22,139,255,0.42)]"
                preload
                fetchPriority="high"
              />
            </motion.div>

            {/* Full wordmark dynamically sized for mobile & PC (capped cleanly for sharp WebP detail) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              style={{ width: "clamp(14.5rem, 52vw, 29rem)" }}
              className="relative"
            >
              <Image
                src="/images/devlytics-wordmark-full.webp"
                alt="Devlytics — BUILD • ANALYZE • INNOVATE"
                width={520}
                height={148}
                className="w-full h-auto object-contain"
                preload
              />
            </motion.div>

            {/* Dynamic hairline electric-blue progress bar */}
            <div
              className="relative mt-6 sm:mt-8 h-[2px] bg-white/10 rounded-full overflow-hidden"
              style={{ width: "clamp(11rem, 30vw, 24rem)" }}
            >
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-transparent via-[#168BFF] to-[#5EB1FF]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
