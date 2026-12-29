"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue } from "framer-motion";

/**
 * Clean click-only pointer behavior requested by user:
 * - No arrow & NO stray blue dot while scrolling/reading normal space.
 * - Sleek electric-blue metallic arrow appears ONLY when hovering a clickable element.
 * - Disappears immediately after clicking!
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [showArrow, setShowArrow] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || reduce) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-ready");

    const isClickable = (el: EventTarget | null) => {
      const target = el as HTMLElement | null;
      if (!target || typeof target.closest !== "function") return false;
      return Boolean(
        target.closest("a, button, [role='button'], [data-cursor='hover'], select")
      );
    };

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setShowArrow(isClickable(e.target));
    };

    // Hide arrow right away when clicking
    const onClick = () => setShowArrow(false);
    // Hide arrow while scrolling
    const onScroll = () => setShowArrow(false);
    const onLeave = () => setShowArrow(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("click", onClick, true);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("custom-cursor-ready");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
      aria-hidden="true"
    >
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          transformOrigin: "2px 2px",
        }}
        animate={{
          opacity: showArrow ? 1 : 0,
          scale: showArrow ? 1 : 0.7,
        }}
        transition={{ duration: 0.12, ease: "easeOut" }}
        className="fixed top-0 left-0 drop-shadow-[0_0_10px_rgba(22,139,255,0.75)]"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="dv-arrow-grad"
              x1="2"
              y1="2"
              x2="24"
              y2="24"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="48%" stopColor="#7CC4FF" />
              <stop offset="100%" stopColor="#087EFF" />
            </linearGradient>
          </defs>
          <path
            d="M3 2L24 12.2L14.2 14.8L11.2 24.5L3 2Z"
            fill="url(#dv-arrow-grad)"
            stroke="#050B18"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </div>
  );
}
