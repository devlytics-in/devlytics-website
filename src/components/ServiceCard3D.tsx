"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/lib/site-config";

interface ServiceCard3DProps {
  service: ServiceItem;
  index: number;
}

export function ServiceCard3D({ service, index }: ServiceCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5.5, -5.5]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-5.5, 5.5]), {
    stiffness: 220,
    damping: 22,
  });

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { rootMargin: "140px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Zero React re-renders on hover — updates CSS spotlight directly on DOM node
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);
    if (spotRef.current) {
      spotRef.current.style.opacity = "1";
      spotRef.current.style.background = `radial-gradient(340px circle at ${px * 100}% ${py * 100}%, rgba(22,139,255,0.14), transparent 56%)`;
    }
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
    if (spotRef.current) {
      spotRef.current.style.opacity = "0";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY }}
        data-anim={inView ? "running" : "paused"}
        data-cursor="hover"
        className="group relative flex flex-col h-full rounded-3xl overflow-hidden card-theme transition-colors duration-300 hover:border-[#168BFF]/55"
      >
        <div
          ref={spotRef}
          className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300"
        />

        {/* Framed 3D studio render — single GPU animation layer (Ken Burns + drift + sheen), paused off-screen */}
        <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#071225] sheen-overlay media-contain border-b border-theme">
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={`object-cover ${
              index % 2 === 0 ? "animate-kenburns" : "animate-kenburns-alt"
            }`}
            style={{ animationDelay: `${index * -1.4}s` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071225]/70 via-transparent to-transparent pointer-events-none" />

          <span className="absolute top-4 left-4 z-10 inline-flex items-center px-2.5 py-1 rounded-full font-mono-tech text-[11px] tracking-[0.18em] text-[#E4EBF4] bg-black/78 border border-white/15">
            {service.index}
          </span>

          <Link
            href={`/services#${service.id}`}
            aria-label={`Explore ${service.title}`}
            className="absolute top-4 right-4 z-30 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/78 border border-white/20 text-white transition-all duration-300 group-hover:bg-[#168BFF] group-hover:border-[#168BFF] group-hover:rotate-12"
          >
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="relative z-10 flex flex-col flex-1 px-6 pb-6 pt-5">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#168BFF] mb-2">
            {service.shortTag}
          </p>
          <h3 className="font-display text-xl font-semibold text-theme-main tracking-tight mb-2.5">
            {service.title}
          </h3>
          <p className="text-sm text-theme-muted leading-relaxed mb-5">
            {service.description}
          </p>

          <div className="mt-auto flex flex-wrap gap-1.5 pt-4 border-t border-theme">
            {service.capabilities.slice(0, 3).map((cap) => (
              <span
                key={cap}
                className="text-[11px] chip-theme px-2.5 py-1 rounded-full"
              >
                {cap}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
