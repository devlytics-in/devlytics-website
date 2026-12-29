"use client";

import { useEffect, useRef, useState } from "react";

interface ViewportAnimProps {
  children: React.ReactNode;
  className?: string;
  rootMargin?: string;
}

/**
 * Lightweight IntersectionObserver wrapper that pauses CSS keyframe animations
 * inside off-screen sections/cards so scrolling stays 60fps.
 */
export function ViewportAnim({
  children,
  className = "",
  rootMargin = "160px 0px",
}: ViewportAnimProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setActive(entry.isIntersecting);
      },
      { rootMargin }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return (
    <div
      ref={ref}
      data-anim={active ? "running" : "paused"}
      className={className}
    >
      {children}
    </div>
  );
}
