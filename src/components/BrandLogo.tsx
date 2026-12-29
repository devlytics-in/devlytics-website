"use client";

import Image from "next/image";
import { useTheme } from "./ThemeProvider";

interface BrandLogoProps {
  size?: "sm" | "md";
  showTagline?: boolean;
}

/**
 * Exact uploaded Devlytics wordmark PNG (metallic brushed silver/navy,
 * neural "D", glowing electric-blue "y").
 * - Full Black mode: pure transparent glowing silver+blue PNG (ZERO background!)
 * - Full White mode: pure transparent obsidian-navy+electric-blue PNG (ZERO background pill!)
 * Strictly STATIC (no rotation/spin!).
 */
export function BrandLogo({ size = "md", showTagline = false }: BrandLogoProps) {
  const { theme } = useTheme();
  const isSm = size === "sm";
  const w = isSm ? 132 : 204;
  const h = isSm ? 30 : 58;

  const src =
    theme === "light"
      ? showTagline
        ? "/images/devlytics-wordmark-full-light.webp"
        : "/images/devlytics-wordmark-nav-light.webp"
      : showTagline
      ? "/images/devlytics-wordmark-full.webp"
      : "/images/devlytics-wordmark-nav.webp";

  return (
    <span className="inline-flex items-center select-none bg-transparent">
      <Image
        src={src}
        alt="Devlytics"
        width={w * 2}
        height={h * 2}
        className={`h-auto object-contain block bg-transparent ${
          isSm ? "w-[122px] sm:w-[138px] lg:w-[152px]" : "w-[196px] sm:w-[224px]"
        }`}
        preload={isSm}
        loading="eager"
      />
    </span>
  );
}
