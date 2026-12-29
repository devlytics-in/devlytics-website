"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { usePathname } from "next/navigation";

export function IntroLoader() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;
    try {
      const seen = window.sessionStorage.getItem("devlytics-intro-seen");
      if (seen) return;
      window.sessionStorage.setItem("devlytics-intro-seen", "1");
    } catch {
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    setShow(true);
    const timer = window.setTimeout(() => setShow(false), 950);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="devlytics-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#000000] px-6"
          aria-label="Loading Devlytics"
        >
          {/* Pure transparent static swirl logo — ZERO background disc! */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-28 h-28 mb-5"
          >
            <Image
              src="/images/devlytics-swirl-transparent.webp"
              alt="Devlytics Logo"
              fill
              sizes="112px"
              className="object-contain drop-shadow-[0_10px_28px_rgba(22,139,255,0.35)]"
              preload
            />
          </motion.div>

          {/* Exact Pic 1 wordmark PNG */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.35 }}
            className="w-60 sm:w-72"
          >
            <Image
              src="/images/devlytics-wordmark-full.webp"
              alt="Devlytics — BUILD • ANALYZE • INNOVATE"
              width={560}
              height={160}
              className="w-full h-auto object-contain"
              preload
            />
          </motion.div>

          <div className="mt-5 w-44 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full bg-gradient-to-r from-transparent via-[#168BFF] to-[#5EB1FF]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
