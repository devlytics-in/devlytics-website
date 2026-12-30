"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Copy,
  Mail,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { SERVICES, SITE_CONFIG } from "@/lib/site-config";

const STACK_MAP: Record<string, string[]> = {
  "Web Development": ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  "Software Development": ["NestJS / Node.js", "PostgreSQL", "Prisma", "Redis"],
  "AI & Automation": ["Python", "Gemini / OpenAI APIs", "Workflow Queues", "RAG"],
  "Data Analytics": ["Python", "PostgreSQL", "Executive BI Charts", "ETL"],
  "Mobile App Development": ["React Native / Flutter", "REST APIs", "Push Sync"],
  "Digital Marketing": ["Technical SEO", "GA4 Attribution", "Conversion Funnels"],
};

const QUICK_BUILDS = [
  "A SaaS web platform",
  "An AI assistant or automation",
  "A business analytics dashboard",
  "A mobile app (iOS & Android)",
  "A premium company website",
];

const ASSISTANT_CURRENCIES = [
  { code: "INR", symbol: "₹", presets: ["₹25,000", "₹50,000", "₹1,00,000", "₹2,50,000+"] },
  { code: "USD", symbol: "$", presets: ["$1,000", "$3,000", "$5,000", "$15,000+"] },
  { code: "EUR", symbol: "€", presets: ["€1,000", "€3,000", "€5,000", "€12,000+"] },
  { code: "GBP", symbol: "£", presets: ["£800", "£2,500", "£5,000", "£10,000+"] },
  { code: "OTHER", symbol: "", presets: [] },
];

const STARTS = ["Immediately", "Within 2–4 weeks", "1–3 months", "Exploring ideas"];

export function AIProjectAssistant() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState("");
  const [service, setService] = useState("");
  const [currency, setCurrency] = useState("INR");
  const [customAmt, setCustomAmt] = useState("");
  const [budget, setBudget] = useState("");
  const [start, setStart] = useState("");
  const [copied, setCopied] = useState(false);

  const activeCurr =
    ASSISTANT_CURRENCIES.find((c) => c.code === currency) || ASSISTANT_CURRENCIES[0];

  const reset = () => {
    setStep(0);
    setGoal("");
    setService("");
    setCurrency("INR");
    setCustomAmt("");
    setBudget("");
    setStart("");
    setCopied(false);
  };

  const suggestedStack = STACK_MAP[service] || ["Next.js", "TypeScript", "AI APIs"];

  const summaryText = `Devlytics AI Project Assistant Brief\n\n• What I want to build: ${goal}\n• Primary service: ${service}\n• Estimated budget: ${budget}\n• Target start: ${start}\n• Suggested stack direction: ${suggestedStack.join(", ")}`;

  const mailHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `AI Assistant Brief — ${service || "New Project"}`
  )}&body=${encodeURIComponent(summaryText)}`;

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        aria-label="Open Devlytics AI Project Assistant"
        suppressHydrationWarning
        data-cursor="hover"
        className="fixed bottom-4 right-4 z-[80] inline-flex items-center gap-2 rounded-full px-3.5 py-2.5 card-theme border-[#168BFF]/50 text-theme-main shadow-[0_10px_28px_rgba(22,139,255,0.28)] hover:border-[#168BFF] transition-all"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#168BFF] opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#168BFF]" />
        </span>
        <Bot className="w-4 h-4 text-[#168BFF]" />
        <span className="hidden sm:inline text-xs font-medium">Assistant</span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-18 right-4 z-[85] w-[calc(100vw-2rem)] max-w-[390px] rounded-3xl card-theme border-[#168BFF]/40 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-theme bg-theme-alt">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#168BFF]/15 border border-[#168BFF]/40 text-[#168BFF]">
                  <Sparkles className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold leading-none text-theme-main">
                    Devlytics Assistant
                  </p>
                  <p className="font-mono-tech text-[10px] text-[#168BFF] mt-1 tracking-wider">
                    INTERACTIVE PROJECT BRIEF
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={reset}
                    title="Restart"
                    className="p-1.5 rounded-full text-theme-muted hover:text-theme-main"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close assistant"
                  className="p-1.5 rounded-full text-theme-muted hover:text-theme-main"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="h-[2px] w-full bg-[#168BFF]/15">
              <motion.div
                className="h-full bg-gradient-to-r from-[#168BFF] to-[#6AB8FF]"
                animate={{ width: `${Math.min(100, ((step + 1) / 5) * 100)}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            <div className="p-5 min-h-[290px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div
                    key="q0"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    className="space-y-4"
                  >
                    <p className="font-mono-tech text-[10px] text-theme-muted uppercase tracking-[0.2em]">
                      Question 1 of 4
                    </p>
                    <h4 className="font-display text-lg font-semibold leading-snug text-theme-main">
                      What do you want to build?
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_BUILDS.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => {
                            setGoal(q);
                            setStep(1);
                          }}
                          className="text-left text-xs px-3 py-2 rounded-xl chip-theme hover:border-[#168BFF] hover:text-[#168BFF] transition-all"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2 pt-1">
                      <input
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && goal.trim()) setStep(1);
                        }}
                        placeholder="Or type your idea..."
                        className="flex-1 rounded-xl input-theme px-3 py-2 text-xs"
                      />
                      <button
                        type="button"
                        disabled={!goal.trim()}
                        onClick={() => setStep(1)}
                        className="inline-flex items-center justify-center rounded-xl px-3 bg-[#168BFF] disabled:opacity-40 text-white"
                        aria-label="Next question"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div
                    key="q1"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    className="space-y-4"
                  >
                    <p className="font-mono-tech text-[10px] text-theme-muted uppercase tracking-[0.2em]">
                      Question 2 of 4
                    </p>
                    <h4 className="font-display text-lg font-semibold leading-snug text-theme-main">
                      Which service do you need?
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      {SERVICES.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => {
                            setService(s.title);
                            setStep(2);
                          }}
                          className="flex items-center justify-between text-left text-xs px-3.5 py-2.5 rounded-xl chip-theme hover:border-[#168BFF] transition-all"
                        >
                          <span className="font-medium text-theme-main">{s.title}</span>
                          <span className="text-[10px] text-[#168BFF]">{s.shortTag}</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="q2"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    className="space-y-4"
                  >
                    <p className="font-mono-tech text-[10px] text-theme-muted uppercase tracking-[0.2em]">
                      Question 3 of 4
                    </p>
                    <h4 className="font-display text-lg font-semibold leading-snug text-theme-main">
                      What is your estimated budget?
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {ASSISTANT_CURRENCIES.map((c) => (
                        <button
                          key={c.code}
                          type="button"
                          onClick={() => setCurrency(c.code)}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-mono-tech border transition-all ${
                            currency === c.code
                              ? "bg-[#168BFF] border-[#168BFF] text-white"
                              : "chip-theme hover:border-[#168BFF]"
                          }`}
                        >
                          {c.code === "OTHER" ? "Other" : `${c.code} ${c.symbol}`}
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <input
                        value={customAmt}
                        onChange={(e) => setCustomAmt(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && customAmt.trim()) {
                            setBudget(
                              `${activeCurr.symbol}${customAmt.trim()} (${
                                currency === "OTHER" ? "Custom" : currency
                              })`
                            );
                            setStep(3);
                          }
                        }}
                        placeholder={
                          currency === "OTHER"
                            ? "e.g. 5000 AUD"
                            : `Type amount in ${currency}...`
                        }
                        className="flex-1 rounded-xl input-theme px-3 py-2 text-xs"
                      />
                      <button
                        type="button"
                        disabled={!customAmt.trim()}
                        onClick={() => {
                          setBudget(
                            `${activeCurr.symbol}${customAmt.trim()} (${
                              currency === "OTHER" ? "Custom" : currency
                            })`
                          );
                          setStep(3);
                        }}
                        className="inline-flex items-center justify-center rounded-xl px-3 bg-[#168BFF] disabled:opacity-40 text-white"
                        aria-label="Next question"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="q3"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    className="space-y-4"
                  >
                    <p className="font-mono-tech text-[10px] text-theme-muted uppercase tracking-[0.2em]">
                      Question 4 of 4
                    </p>
                    <h4 className="font-display text-lg font-semibold leading-snug text-theme-main">
                      When do you want to start?
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      {STARTS.map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => {
                            setStart(st);
                            setStep(4);
                          }}
                          className="text-left text-xs px-3.5 py-2.5 rounded-xl chip-theme hover:border-[#168BFF] hover:text-[#168BFF] transition-all font-medium"
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="summary"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-4"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[#168BFF] uppercase tracking-[0.2em]">
                      <Sparkles className="w-3 h-3" />
                      Blueprint Ready
                    </span>
                    <h4 className="font-display text-lg font-semibold leading-snug text-theme-main">
                      Recommended starting direction
                    </h4>

                    <div className="rounded-2xl chip-theme p-3.5 space-y-2 text-xs text-theme-soft">
                      <div>
                        <span className="text-theme-muted">Goal:</span> {goal}
                      </div>
                      <div>
                        <span className="text-theme-muted">Service:</span>{" "}
                        <span className="text-theme-main font-medium">{service}</span>
                      </div>
                      <div>
                        <span className="text-theme-muted">Budget:</span> {budget}
                      </div>
                      <div>
                        <span className="text-theme-muted">Start:</span> {start}
                      </div>
                    </div>

                    <div>
                      <p className="font-mono-tech text-[9px] uppercase tracking-[0.18em] text-theme-muted mb-1.5">
                        Suggested Stack
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {suggestedStack.map((st) => (
                          <span
                            key={st}
                            className="text-[10px] px-2.5 py-1 rounded-full bg-[#168BFF]/12 border border-[#168BFF]/35 text-[#168BFF]"
                          >
                            {st}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-1">
                      <a
                        href={mailHref}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-medium bg-gradient-to-r from-[#168BFF] to-[#087EFF] text-white"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Send Brief
                      </a>
                      <button
                        type="button"
                        onClick={copySummary}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium chip-theme text-theme-main hover:border-[#168BFF]"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        {copied ? "Copied" : "Copy"}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <p className="text-[10px] text-theme-muted mt-4 pt-3 border-t border-theme">
                Guided briefing assistant — connects directly to {SITE_CONFIG.email}.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
