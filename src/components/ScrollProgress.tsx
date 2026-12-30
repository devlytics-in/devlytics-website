"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      suppressHydrationWarning
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 z-[100] h-[2px] bg-gradient-to-r from-[#087EFF] via-[#5EB1FF] to-[#E4EBF4] shadow-[0_0_12px_rgba(22,139,255,0.8)] pointer-events-none"
      aria-hidden="true"
    />
  );
}
