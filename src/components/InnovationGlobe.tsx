"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Globe2, Sparkles } from "lucide-react";

interface TechNode {
  name: string;
  tag: string;
  focus: string;
  lat: number;
  lon: number;
}

// Connected Technology Nodes (100% authentic capabilities — no fake country offices!)
const TECH_NODES: TechNode[] = [
  { name: "Web & SaaS", tag: "Digital Experiences", focus: "Next.js, React, SaaS portals, and high-speed web platforms.", lat: 14, lon: 80 },
  { name: "Software", tag: "Smart Systems", focus: "Multi-tenant architectures, secure APIs, and workflow engines.", lat: 36, lon: 18 },
  { name: "AI & Automation", tag: "Intelligent Ops", focus: "Practical AI copilots, smart assistants, and automated pipelines.", lat: 22, lon: 138 },
  { name: "Data Analytics", tag: "Decision Clarity", focus: "Executive dashboards, clean pipelines, and trend intelligence.", lat: -10, lon: 108 },
  { name: "Mobile Apps", tag: "Connected Products", focus: "Cross-platform iOS & Android apps with smooth realtime sync.", lat: 40, lon: -65 },
  { name: "Digital Growth", tag: "Brand Visibility", focus: "Technical SEO, attribution setup, and conversion strategy.", lat: 26, lon: 48 },
];

const ARCS: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [1, 4],
  [2, 5],
];

function latLonToVec3(latDeg: number, lonDeg: number) {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return {
    x: Math.cos(lat) * Math.sin(lon),
    y: -Math.sin(lat),
    z: Math.cos(lat) * Math.cos(lon),
  };
}

function rotatePoint(p: { x: number; y: number; z: number }, rotX: number, rotY: number) {
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = p.x * cosY + p.z * sinY;
  const z1 = -p.x * sinY + p.z * cosY;

  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

/**
 * Outer metallic globe housing (devlytics-globe.jpg) stays 100% ROCK-SOLID STILL.
 * ONLY the inner round world sphere rotates continuously inside it via a live 3D Canvas!
 */
export function InnovationGlobe() {
  const [selectedNode, setSelectedNode] = useState<TechNode>(TECH_NODES[0]);
  const selectedNameRef = useRef(TECH_NODES[0].name);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const stateRef = useRef({ rotY: -1.4, targetRotY: null as number | null, rotX: 0.25 });

  useEffect(() => {
    selectedNameRef.current = selectedNode.name;
  }, [selectedNode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Precompute dot matrix & brightness flags once (zero trig cluster math per frame!)
    const dotCount = 340;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const dots: { x: number; y: number; z: number; s: number; bright: boolean }[] = [];
    for (let i = 0; i < dotCount; i++) {
      const y = 1 - (i / (dotCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      const cluster = Math.sin(x * 5.2) * Math.cos(y * 4.5) + Math.sin(z * 4.8);
      dots.push({ x, y, z, s: i % 5 === 0 ? 1.65 : 1.0, bright: cluster > 0.15 });
    }

    const nodeVecs = TECH_NODES.map((n) => ({ node: n, v: latLonToVec3(n.lat, n.lon) }));

    // Offscreen cached sphere layers (base + highlight/rim) rebuilt only on resize
    const baseCanvas = document.createElement("canvas");
    const overlayCanvas = document.createElement("canvas");

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let tick = 0;
    let inView = false;
    let docVisible = !document.hidden;

    const buildStaticLayers = () => {
      const cw = Math.max(1, Math.floor(width * dpr));
      const ch = Math.max(1, Math.floor(height * dpr));
      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.495;

      baseCanvas.width = cw;
      baseCanvas.height = ch;
      const bctx = baseCanvas.getContext("2d");
      if (bctx) {
        bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        bctx.beginPath();
        bctx.arc(cx, cy, radius, 0, Math.PI * 2);
        bctx.clip();
        const base = bctx.createRadialGradient(
          cx - radius * 0.28,
          cy - radius * 0.3,
          radius * 0.08,
          cx,
          cy,
          radius
        );
        base.addColorStop(0, "rgba(28, 72, 128, 0.88)");
        base.addColorStop(0.55, "rgba(8, 22, 46, 0.93)");
        base.addColorStop(1, "rgba(3, 8, 18, 0.97)");
        bctx.fillStyle = base;
        bctx.fillRect(0, 0, width, height);
      }

      overlayCanvas.width = cw;
      overlayCanvas.height = ch;
      const octx = overlayCanvas.getContext("2d");
      if (octx) {
        octx.setTransform(dpr, 0, 0, dpr, 0, 0);
        octx.beginPath();
        octx.arc(cx, cy, radius, 0, Math.PI * 2);
        octx.clip();

        const spec = octx.createRadialGradient(
          cx - radius * 0.35,
          cy - radius * 0.36,
          radius * 0.04,
          cx - radius * 0.15,
          cy - radius * 0.15,
          radius * 0.72
        );
        spec.addColorStop(0, "rgba(255, 255, 255, 0.24)");
        spec.addColorStop(0.35, "rgba(120, 198, 255, 0.08)");
        spec.addColorStop(1, "rgba(22, 139, 255, 0)");
        octx.fillStyle = spec;
        octx.fillRect(0, 0, width, height);

        const rim = octx.createRadialGradient(cx, cy, radius * 0.78, cx, cy, radius);
        rim.addColorStop(0, "rgba(0,0,0,0)");
        rim.addColorStop(1, "rgba(2, 12, 28, 0.72)");
        octx.fillStyle = rim;
        octx.fillRect(0, 0, width, height);
      }
    };

    const drawFrame = () => {
      tick += 0.018;
      const st = stateRef.current;
      if (!reduce) {
        if (st.targetRotY !== null) {
          const diff = st.targetRotY - st.rotY;
          st.rotY += diff * 0.06;
          if (Math.abs(diff) < 0.01) st.targetRotY = null;
        } else {
          st.rotY += 0.0085;
        }
      }

      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.495;

      // Cached sphere base
      ctx.drawImage(baseCanvas, 0, 0, width, height);

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // Batched longitude lines
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      for (let m = 0; m < 8; m++) {
        const lon = (m * Math.PI) / 4;
        let started = false;
        for (let step = 0; step <= 36; step++) {
          const lat = -Math.PI / 2 + (step / 36) * Math.PI;
          const r = rotatePoint(
            {
              x: Math.cos(lat) * Math.sin(lon),
              y: -Math.sin(lat),
              z: Math.cos(lat) * Math.cos(lon),
            },
            st.rotX,
            st.rotY
          );
          if (r.z > -0.05) {
            const sx = cx + r.x * radius;
            const sy = cy + r.y * radius;
            if (!started) {
              ctx.moveTo(sx, sy);
              started = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          } else {
            started = false;
          }
        }
      }
      ctx.strokeStyle = "rgba(86, 174, 255, 0.28)";
      ctx.stroke();

      // Batched non-equator latitude rings + equator highlight
      for (const isEquator of [false, true]) {
        const lats = isEquator ? [0] : [-45, -20, 20, 45];
        ctx.beginPath();
        for (const latDeg of lats) {
          const lat = (latDeg * Math.PI) / 180;
          const cosLat = Math.cos(lat);
          const negSinLat = -Math.sin(lat);
          let started = false;
          for (let step = 0; step <= 44; step++) {
            const lon = (step / 44) * Math.PI * 2;
            const r = rotatePoint(
              { x: cosLat * Math.sin(lon), y: negSinLat, z: cosLat * Math.cos(lon) },
              st.rotX,
              st.rotY
            );
            if (r.z > -0.05) {
              const sx = cx + r.x * radius;
              const sy = cy + r.y * radius;
              if (!started) {
                ctx.moveTo(sx, sy);
                started = true;
              } else {
                ctx.lineTo(sx, sy);
              }
            } else {
              started = false;
            }
          }
        }
        ctx.strokeStyle = isEquator
          ? "rgba(130, 200, 255, 0.42)"
          : "rgba(199, 208, 219, 0.16)";
        ctx.stroke();
      }

      // Batched dot matrix into 4 depth/brightness passes (340 arcs -> 4 fills!)
      const bNear: number[] = [];
      const bFar: number[] = [];
      const dNear: number[] = [];
      const dFar: number[] = [];

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const r = rotatePoint(d, st.rotX, st.rotY);
        if (r.z < -0.15) continue;
        const depth = (r.z + 1) / 2;
        const sx = cx + r.x * radius;
        const sy = cy + r.y * radius;
        const rad = d.s * (d.bright ? 1.0 : 0.6) * (0.65 + depth * 0.45);
        const target = d.bright ? (r.z > 0.35 ? bNear : bFar) : r.z > 0.35 ? dNear : dFar;
        target.push(sx, sy, rad);
      }

      const flushDots = (arr: number[], fill: string) => {
        if (!arr.length) return;
        ctx.beginPath();
        for (let i = 0; i < arr.length; i += 3) {
          const x = arr[i];
          const y = arr[i + 1];
          const rad = arr[i + 2];
          ctx.moveTo(x + rad, y);
          ctx.arc(x, y, rad, 0, Math.PI * 2);
        }
        ctx.fillStyle = fill;
        ctx.fill();
      };

      flushDots(dFar, "rgba(199, 208, 219, 0.16)");
      flushDots(dNear, "rgba(199, 208, 219, 0.28)");
      flushDots(bFar, "rgba(126, 206, 255, 0.48)");
      flushDots(bNear, "rgba(126, 206, 255, 0.9)");

      // Data arcs connecting technology nodes
      const projected = nodeVecs.map(({ node, v }) => {
        const r = rotatePoint(v, st.rotX, st.rotY);
        return { node, r, x: cx + r.x * radius, y: cy + r.y * radius };
      });

      ctx.beginPath();
      const pulsePts: number[] = [];
      for (let i = 0; i < ARCS.length; i++) {
        const [aI, bI] = ARCS[i];
        const a = projected[aI];
        const b = projected[bI];
        if (a.r.z < -0.2 && b.r.z < -0.2) continue;
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2 - radius * 0.14;
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(mx, my, b.x, b.y);

        const t = (tick * 0.55 + i * 0.2) % 1;
        const inv = 1 - t;
        pulsePts.push(
          inv * inv * a.x + 2 * inv * t * mx + t * t * b.x,
          inv * inv * a.y + 2 * inv * t * my + t * t * b.y
        );
      }
      ctx.strokeStyle = "rgba(22, 139, 255, 0.58)";
      ctx.lineWidth = 1.1;
      ctx.stroke();

      if (pulsePts.length) {
        ctx.beginPath();
        for (let i = 0; i < pulsePts.length; i += 2) {
          ctx.moveTo(pulsePts[i] + 2.2, pulsePts[i + 1]);
          ctx.arc(pulsePts[i], pulsePts[i + 1], 2.2, 0, Math.PI * 2);
        }
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
      }

      // Technology node pins
      const activeName = selectedNameRef.current;
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        if (p.r.z < 0.05) continue;
        const active = p.node.name === activeName;
        const pulse = (Math.sin(tick * 3.5 + i) + 1) / 2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, active ? 6 + pulse * 4 : 3.5 + pulse * 2, 0, Math.PI * 2);
        ctx.strokeStyle = active
          ? `rgba(255, 255, 255, ${0.85 - pulse * 0.4})`
          : `rgba(22, 139, 255, ${0.55 - pulse * 0.3})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(p.x, p.y, active ? 3.2 : 2.1, 0, Math.PI * 2);
        ctx.fillStyle = active ? "#FFFFFF" : "#5EB1FF";
        ctx.fill();
      }

      ctx.restore();

      // Cached specular + rim shading
      ctx.drawImage(overlayCanvas, 0, 0, width, height);
    };

    const loop = () => {
      if (!inView || !docVisible || reduce) {
        raf = 0;
        return;
      }
      drawFrame();
      raf = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (!reduce && inView && docVisible && !raf) {
        raf = requestAnimationFrame(loop);
      }
    };

    const stopLoop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStaticLayers();
      drawFrame();
    };

    const onVisibility = () => {
      docVisible = !document.hidden;
      if (docVisible) startLoop();
      else stopLoop();
    };

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined" && sectionRef.current) {
      const el = sectionRef.current;
      io = new IntersectionObserver(
        (entries) => {
          inView = Boolean(entries[0]?.isIntersecting);
          el.dataset.anim = inView ? "running" : "paused";
          if (inView) {
            drawFrame();
            startLoop();
          } else {
            stopLoop();
          }
        },
        { rootMargin: "140px 0px" }
      );
      io.observe(el);
    } else {
      inView = true;
    }

    resize();
    startLoop();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stopLoop();
      io?.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const handleSelectNode = (node: TechNode) => {
    setSelectedNode(node);
    stateRef.current.targetRotY = -(node.lon * Math.PI) / 180;
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-16 sm:py-20 lg:py-24 bg-theme-alt bg-arch-grid overflow-hidden border-y border-theme"
    >
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[620px] h-[620px] rounded-full bg-[radial-gradient(circle,rgba(22,139,255,0.2)_0%,transparent_65%)] animate-orb-drift"
        style={{ opacity: "var(--orb-opacity)" }}
      />

      <div className="relative site-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 space-y-6"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#168BFF]/35 bg-[#168BFF]/10 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#168BFF]">
            <Globe2 className="w-3.5 h-3.5" />
            Digital Innovation Globe
          </span>

          <h2
            className="font-display font-semibold tracking-tight text-theme-main leading-[1.06]"
            style={{ fontSize: "clamp(2rem, 3.6vw, 3.4rem)" }}
          >
            Connected{" "}
            <span className="text-hero-gradient">Technology Ecosystem.</span>
          </h2>

          <p className="text-sm sm:text-base text-theme-muted leading-relaxed max-w-xl">
            Six interconnected capabilities working together to turn bold ideas
            into reliable software, intelligent automation, and measurable growth.
          </p>

          {/* Clean 2x3 interactive capability selector grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {TECH_NODES.map((node) => {
              const active = node.name === selectedNode.name;
              return (
                <button
                  key={node.name}
                  type="button"
                  onClick={() => handleSelectNode(node)}
                  className={`flex flex-col items-start text-left rounded-xl p-3.5 border transition-all ${
                    active
                      ? "bg-[#168BFF] text-white border-[#168BFF] shadow-[0_10px_24px_rgba(22,139,255,0.28)]"
                      : "card-theme shadow-none hover:border-[#168BFF]/55"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full mb-2 ${
                      active ? "bg-white" : "bg-[#168BFF]"
                    }`}
                  />
                  <span
                    className={`text-xs sm:text-[13px] font-semibold leading-tight ${
                      active ? "text-white" : "text-theme-main"
                    }`}
                  >
                    {node.name}
                  </span>
                  <span
                    className={`text-[10px] mt-0.5 leading-tight ${
                      active ? "text-white/80" : "text-theme-muted"
                    }`}
                  >
                    {node.tag}
                  </span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={selectedNode.name}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="rounded-2xl card-theme p-5 border-[#168BFF]/35 shadow-none flex items-start gap-3.5"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#168BFF]/12 text-[#168BFF] shrink-0 mt-0.5">
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 mb-1">
                <span className="text-theme-main font-display font-semibold text-base sm:text-lg">
                  {selectedNode.name}
                </span>
                <span className="font-mono-tech text-[10px] text-[#168BFF] uppercase tracking-[0.18em]">
                  {selectedNode.tag}
                </span>
              </div>
              <p className="text-sm text-theme-muted leading-relaxed">
                {selectedNode.focus}
              </p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 flex flex-col items-center lg:items-end justify-center"
        >
          <div className="flex flex-col items-center gap-5">
            <div className="relative p-3 sm:p-4 rounded-full border border-[#168BFF]/20 bg-[#168BFF]/[0.03]">
              <div className="relative w-[310px] h-[310px] sm:w-[440px] sm:h-[440px] lg:w-[470px] lg:h-[470px] shrink-0 rounded-full overflow-hidden bg-[#06090F] ring-1 ring-[#168BFF]/35 shadow-[0_24px_70px_rgba(22,139,255,0.24)]">
                <Image
                  src="/images/devlytics-globe.webp"
                  alt="Devlytics metallic globe housing"
                  fill
                  sizes="(max-width: 640px) 310px, 470px"
                  className="object-cover"
                />

                <div
                  className="absolute rounded-full overflow-hidden pointer-events-none"
                  style={{
                    left: "58.0%",
                    top: "38.8%",
                    width: "36.8%",
                    height: "36.8%",
                    transform: "translate(-50%, -50%)",
                    boxShadow: "0 0 28px rgba(22, 139, 255, 0.55) inset",
                  }}
                >
                  <canvas
                    ref={canvasRef}
                    className="w-full h-full block"
                    aria-label="Rotating 3D inner technology globe"
                  />
                </div>

                <div
                  className="pointer-events-none absolute rounded-full ring-1 ring-[#6AB8FF]/55"
                  style={{
                    left: "58.0%",
                    top: "38.8%",
                    width: "36.8%",
                    height: "36.8%",
                    transform: "translate(-50%, -50%)",
                  }}
                />
              </div>
            </div>

            <div className="inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 chip-theme">
              <span className="w-1.5 h-1.5 rounded-full bg-[#168BFF]" />
              <span className="whitespace-nowrap font-mono-tech text-[10px] uppercase tracking-[0.22em] text-theme-soft">
                Connected Technology Ecosystem
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
