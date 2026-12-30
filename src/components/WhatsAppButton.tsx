"use client";

import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function WhatsAppButton() {
  const href = SITE_CONFIG.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        SITE_CONFIG.whatsappPrefill
      )}`
    : "/contact#enquiry";

  const isExternal = Boolean(SITE_CONFIG.whatsappNumber);

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-label={isExternal ? "Chat on WhatsApp" : "Message Devlytics"}
      title={isExternal ? "Chat on WhatsApp" : "Message Devlytics"}
      suppressHydrationWarning
      data-cursor="hover"
      className="fixed bottom-4 left-4 z-[80] inline-flex items-center justify-center w-11 h-11 rounded-full card-theme border-emerald-500/45 text-emerald-500 shadow-[0_10px_28px_rgba(16,185,129,0.22)] hover:border-emerald-400 hover:scale-105 transition-all"
    >
      <MessageCircle className="w-5 h-5" />
    </a>
  );
}
