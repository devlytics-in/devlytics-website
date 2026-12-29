"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

export function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const parent = canvas.parentElement;
    if (!parent) return;

    let raf = 0;
    let width = 0;
    let height = 0;
    let inView = true;
    let docVisible = !document.hidden;
    let rectDirty = true;
    let cachedRect: DOMRect | null = null;
    const mouse = { x: -9999, y: -9999 };
    let particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rectDirty = true;

      const count = Math.min(52, Math.max(24, Math.floor((width * height) / 24000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.5 + 0.65,
        alpha: Math.random() * 0.48 + 0.24,
      }));

      if (reduce) drawFrame();
    };

    const markRectDirty = () => {
      rectDirty = true;
    };

    const onMove = (e: MouseEvent) => {
      if (!inView) return;
      if (rectDirty || !cachedRect) {
        cachedRect = canvas.getBoundingClientRect();
        rectDirty = false;
      }
      mouse.x = e.clientX - cachedRect.left;
      mouse.y = e.clientY - cachedRect.top;
    };

    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const maxDistSq = 128 * 128;
      const nearDistSq = 68 * 68;
      const mouseDistSq = 175 * 175;

      // Update positions & batch dots into 2 alpha buckets
      const dimDots: Particle[] = [];
      const brightDots: Particle[] = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          // Subtle attraction toward cursor
          if (mouse.x > -9000) {
            const dxm = mouse.x - p.x;
            const dym = mouse.y - p.y;
            const distMSq = dxm * dxm + dym * dym;
            if (distMSq < mouseDistSq && distMSq > 1) {
              const inv = 0.14 / Math.sqrt(distMSq);
              p.x += dxm * inv;
              p.y += dym * inv;
            }
          }
        }

        if (p.alpha > 0.48) brightDots.push(p);
        else dimDots.push(p);
      }

      // Batch connecting lines into 2 stroke passes instead of O(N^2) strokes
      ctx.lineWidth = 0.7;

      ctx.beginPath();
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < maxDistSq && dSq >= nearDistSq) {
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
          }
        }
      }
      ctx.strokeStyle = "rgba(22, 139, 255, 0.085)";
      ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          if (dx * dx + dy * dy < nearDistSq) {
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
          }
        }
      }
      ctx.strokeStyle = "rgba(22, 139, 255, 0.16)";
      ctx.stroke();

      // Batch dot fills into 2 fill passes
      if (dimDots.length) {
        ctx.beginPath();
        for (let i = 0; i < dimDots.length; i++) {
          const p = dimDots[i];
          ctx.moveTo(p.x + p.r, p.y);
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        }
        ctx.fillStyle = "rgba(118, 190, 255, 0.34)";
        ctx.fill();
      }

      if (brightDots.length) {
        ctx.beginPath();
        for (let i = 0; i < brightDots.length; i++) {
          const p = brightDots[i];
          ctx.moveTo(p.x + p.r, p.y);
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        }
        ctx.fillStyle = "rgba(138, 204, 255, 0.62)";
        ctx.fill();
      }
    };

    const tick = () => {
      if (!inView || !docVisible || reduce) {
        raf = 0;
        return;
      }
      drawFrame();
      raf = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!reduce && inView && docVisible && !raf) {
        raf = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const onVisibility = () => {
      docVisible = !document.hidden;
      if (docVisible) startLoop();
      else stopLoop();
    };

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          inView = Boolean(entries[0]?.isIntersecting);
          if (inView) startLoop();
          else stopLoop();
        },
        { rootMargin: "80px 0px" }
      );
      io.observe(parent);
    }

    resize();
    startLoop();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", markRectDirty, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    parent.addEventListener("mousemove", onMove, { passive: true });
    parent.addEventListener("mouseleave", onLeave);

    return () => {
      stopLoop();
      io?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", markRectDirty);
      document.removeEventListener("visibilitychange", onVisibility);
      parent.removeEventListener("mousemove", onMove);
      parent.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-90"
      aria-hidden="true"
    />
  );
}
