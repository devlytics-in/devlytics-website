"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Copy, Mail, Send, Sparkles } from "lucide-react";
import { SERVICES, SITE_CONFIG } from "@/lib/site-config";

interface CurrencyOption {
  code: string;
  symbol: string;
  label: string;
  presets: string[];
  placeholder: string;
}

const CURRENCIES: CurrencyOption[] = [
  { code: "INR", symbol: "₹", label: "INR (₹) — Indian Rupee", presets: ["25000", "50000", "100000", "250000"], placeholder: "e.g. 50000" },
  { code: "USD", symbol: "$", label: "USD ($) — US Dollar", presets: ["1000", "3000", "5000", "15000"], placeholder: "e.g. 2500" },
  { code: "EUR", symbol: "€", label: "EUR (€) — Euro", presets: ["1000", "3000", "5000", "12000"], placeholder: "e.g. 2500" },
  { code: "GBP", symbol: "£", label: "GBP (£) — British Pound", presets: ["800", "2500", "5000", "10000"], placeholder: "e.g. 2000" },
  { code: "AED", symbol: "AED", label: "AED — UAE Dirham", presets: ["3000", "8000", "15000", "40000"], placeholder: "e.g. 10000" },
  { code: "SGD", symbol: "S$", label: "SGD (S$) — Singapore Dollar", presets: ["1500", "4000", "8000", "20000"], placeholder: "e.g. 4000" },
  { code: "AUD", symbol: "A$", label: "AUD (A$) — Australian Dollar", presets: ["1500", "4000", "10000", "25000"], placeholder: "e.g. 5000" },
  { code: "CAD", symbol: "C$", label: "CAD (C$) — Canadian Dollar", presets: ["1500", "4000", "10000", "20000"], placeholder: "e.g. 4000" },
  { code: "JPY", symbol: "¥", label: "JPY (¥) — Japanese Yen", presets: ["150000", "400000", "800000", "2000000"], placeholder: "e.g. 300000" },
  { code: "CHF", symbol: "CHF", label: "CHF — Swiss Franc", presets: ["1000", "3000", "6000", "15000"], placeholder: "e.g. 3000" },
  { code: "SAR", symbol: "SAR", label: "SAR — Saudi Riyal", presets: ["3500", "10000", "20000", "50000"], placeholder: "e.g. 12000" },
  { code: "MYR", symbol: "RM", label: "MYR (RM) — Malaysian Ringgit", presets: ["4000", "12000", "25000", "60000"], placeholder: "e.g. 10000" },
  { code: "OTHER", symbol: "", label: "Other Currency", presets: [], placeholder: "Enter amount" },
];

const TIMELINE_OPTIONS = [
  "Immediately",
  "Within 2–4 weeks",
  "1–3 months",
  "Flexible / Exploring",
];

function formatNumber(raw: string, code: string) {
  const num = Number(raw.replace(/,/g, ""));
  if (!Number.isFinite(num) || num <= 0) return raw;
  try {
    return num.toLocaleString(code === "INR" ? "en-IN" : "en-US");
  } catch {
    return raw;
  }
}

export function SmartEnquiry({ compact = false }: { compact?: boolean }) {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Web Development",
  ]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [currencyCode, setCurrencyCode] = useState("INR");
  const [customCurrency, setCustomCurrency] = useState("");
  const [budgetAmount, setBudgetAmount] = useState("");
  const [timeline, setTimeline] = useState("Within 2–4 weeks");
  const [brief, setBrief] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeCurrency =
    CURRENCIES.find((c) => c.code === currencyCode) || CURRENCIES[0];
  const displayCode =
    currencyCode === "OTHER"
      ? (customCurrency.trim().toUpperCase() || "Currency")
      : activeCurrency.code;
  const displaySymbol =
    currencyCode === "OTHER"
      ? (customCurrency.trim().toUpperCase() || "")
      : activeCurrency.symbol;

  const formattedBudget = budgetAmount.trim()
    ? `${displaySymbol ? `${displaySymbol} ` : ""}${formatNumber(
        budgetAmount,
        currencyCode
      )} (${displayCode})`
    : `Not specified (${displayCode})`;

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  const formattedBrief = `New Devlytics Project Brief\n\nName: ${
    name || "Not provided"
  }\nEmail: ${email || "Not provided"}\nCompany: ${company || "N/A"}\nServices: ${
    selectedServices.join(", ") || "Not selected"
  }\nEstimated Budget: ${formattedBudget}\nTarget Start: ${timeline}\n\nProject Brief:\n${
    brief || "Not provided"
  }`;

  const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `Project Enquiry — ${selectedServices.slice(0, 2).join(", ") || "Devlytics"}`
  )}&body=${encodeURIComponent(formattedBrief)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  return (
    <div
      id="enquiry"
      className={`rounded-3xl card-theme overflow-hidden ${
        compact ? "p-6 sm:p-8" : "p-6 sm:p-10 lg:p-12"
      }`}
    >
      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8 space-y-5"
        >
          <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#168BFF]/15 border border-[#168BFF]/40 text-[#168BFF] mx-auto">
            <CheckCircle2 className="w-7 h-7" />
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-theme-main">
            Your project brief is ready.
          </h3>
          <p className="text-sm sm:text-base text-theme-muted max-w-lg mx-auto leading-relaxed">
            Your structured brief is formatted cleanly in your browser. Send it
            directly to{" "}
            <strong className="text-theme-main">{SITE_CONFIG.email}</strong> or
            copy the summary below.
          </p>

          <pre className="text-left text-xs font-mono-tech text-theme-soft input-theme rounded-2xl p-4 max-w-xl mx-auto whitespace-pre-wrap leading-relaxed">
            {formattedBrief}
          </pre>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={mailtoUrl}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium bg-gradient-to-r from-[#168BFF] to-[#087EFF] text-white shadow-[0_0_24px_rgba(22,139,255,0.35)]"
            >
              <Mail className="w-4 h-4" />
              Send via Email App
            </a>
            <button
              type="button"
              onClick={copyBrief}
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium chip-theme text-theme-main hover:border-[#168BFF]"
            >
              <Copy className="w-4 h-4" />
              {copied ? "Copied!" : "Copy Brief"}
            </button>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="text-sm text-theme-muted hover:text-theme-main px-3 py-2"
            >
              Edit Brief
            </button>
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#168BFF] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                Smart Project Enquiry
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-theme-main">
                Tell us what you&apos;re building.
              </h3>
            </div>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-xs font-mono-tech text-theme-muted hover:text-[#168BFF] transition-colors"
            >
              {SITE_CONFIG.email}
            </a>
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-mono-tech uppercase tracking-[0.18em] text-theme-muted">
              Select Required Services
            </label>
            <div className="flex flex-wrap gap-2">
              {SERVICES.map((s) => {
                const active = selectedServices.includes(s.title);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => toggleService(s.title)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                      active
                        ? "bg-[#168BFF] border-[#168BFF] text-white shadow-[0_0_20px_rgba(22,139,255,0.3)]"
                        : "chip-theme hover:border-[#168BFF]/55 hover:text-[#168BFF]"
                    }`}
                  >
                    {s.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs text-theme-muted" htmlFor="enq-name">
                Your Name *
              </label>
              <input
                id="enq-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="w-full rounded-xl input-theme px-4 py-3 text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs text-theme-muted" htmlFor="enq-email">
                Work Email *
              </label>
              <input
                id="enq-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl input-theme px-4 py-3 text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs text-theme-muted" htmlFor="enq-company">
                Company / Brand
              </label>
              <input
                id="enq-company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Optional"
                className="w-full rounded-xl input-theme px-4 py-3 text-sm"
              />
            </div>
          </div>

          {/* Minimal Multi-currency Budget (Default INR ₹ — small top currency pills + direct typed amount only!) */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="block text-xs text-theme-muted" htmlFor="enq-budget-amount">
                Estimated Budget
              </label>
              <div className="flex flex-wrap items-center gap-1.5">
                {["INR", "USD", "EUR", "GBP", "OTHER"].map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      setCurrencyCode(code);
                      setBudgetAmount("");
                    }}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-mono-tech font-medium border transition-all ${
                      currencyCode === code
                        ? "bg-[#168BFF] border-[#168BFF] text-white"
                        : "chip-theme hover:border-[#168BFF]/55"
                    }`}
                  >
                    {code === "OTHER" ? "Other" : code}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              {currencyCode === "OTHER" && (
                <div className="sm:col-span-3">
                  <input
                    aria-label="Custom currency code"
                    value={customCurrency}
                    onChange={(e) => setCustomCurrency(e.target.value)}
                    placeholder="e.g. AED / SGD"
                    maxLength={8}
                    className="w-full rounded-xl input-theme px-3.5 py-3 text-sm uppercase font-mono-tech"
                  />
                </div>
              )}

              <div className={currencyCode === "OTHER" ? "sm:col-span-9 relative" : "sm:col-span-12 relative"}>
                {displaySymbol && (
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#168BFF]">
                    {displaySymbol}
                  </span>
                )}
                <input
                  id="enq-budget-amount"
                  type="text"
                  inputMode="numeric"
                  value={budgetAmount}
                  onChange={(e) =>
                    setBudgetAmount(e.target.value.replace(/[^0-9.,]/g, ""))
                  }
                  placeholder={activeCurrency.placeholder}
                  className={`w-full rounded-xl input-theme py-3 pr-4 text-sm ${
                    displaySymbol
                      ? displaySymbol.length > 2
                        ? "pl-14"
                        : "pl-9"
                      : "pl-4"
                  }`}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5 sm:col-span-2">
              <label className="block text-xs text-theme-muted" htmlFor="enq-timeline">
                Target Start Timeline
              </label>
              <select
                id="enq-timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full rounded-xl input-theme px-4 py-3 text-sm"
              >
                {TIMELINE_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs text-theme-muted" htmlFor="enq-brief">
              Project Brief *
            </label>
            <textarea
              id="enq-brief"
              required
              rows={4}
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder="Briefly describe what you want to build, key goals, or any reference links..."
              className="w-full rounded-xl input-theme px-4 py-3 text-sm resize-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="text-xs text-theme-muted">
              NDA-ready &amp; confidential. Direct response from Devlytics.
            </p>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-medium bg-gradient-to-r from-[#168BFF] to-[#087EFF] text-white shadow-[0_0_26px_rgba(22,139,255,0.35)] hover:shadow-[0_0_38px_rgba(22,139,255,0.52)] transition-all"
            >
              <Send className="w-4 h-4" />
              Generate &amp; Send Brief
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
