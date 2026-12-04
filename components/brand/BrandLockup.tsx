import Image from "next/image";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

interface BrandLockupProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Extra classes for the wordmark, for places that must resize or drop it. */
  wordmarkClassName?: string;
  /** Load the symbol eagerly; set it on the lockup that sits above the fold. */
  priority?: boolean;
}

const sizeMap = {
  sm: {
    symbolWidth: 20,
    wordmark: "text-[0.88rem] tracking-[0.34em]",
    gap: "gap-3",
  },
  md: {
    symbolWidth: 24,
    wordmark: "text-[1rem] tracking-[0.38em]",
    gap: "gap-3.5",
  },
  lg: {
    symbolWidth: 28,
    wordmark: "text-[1.12rem] tracking-[0.42em] sm:text-[1.22rem]",
    gap: "gap-4",
  },
} as const;

export function BrandLockup({
  size = "md",
  className,
  wordmarkClassName,
  priority = false,
}: BrandLockupProps) {
  const config = sizeMap[size];
  const symbolHeight = Math.round((config.symbolWidth * 294) / 300);

  return (
    <span className={cn("brand-lockup inline-flex items-center", config.gap, className)}>
      <Image
        src={siteConfig.brand.symbol}
        alt=""
        width={config.symbolWidth}
        height={symbolHeight}
        loading={priority ? "eager" : "lazy"}
        className="shrink-0"
        style={{ width: config.symbolWidth, height: symbolHeight }}
      />
      <span
        className={cn(
          "brand-wordmark font-wordmark font-medium whitespace-nowrap uppercase leading-none text-ink",
          config.wordmark,
          wordmarkClassName,
        )}
        aria-hidden="true"
      >
        YOJI LABS
      </span>
      {/* Read as one word; the spaced, uppercase wordmark is for the eye only. */}
      <span className="sr-only">{siteConfig.name}</span>
    </span>
  );
}
