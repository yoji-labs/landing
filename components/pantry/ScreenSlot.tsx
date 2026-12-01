import Image from "next/image";
import type { ReactNode } from "react";
import type { PantryScreenSlot } from "@/content/pantry-content";

interface ScreenSlotProps {
  slot: PantryScreenSlot;
  /** Illustrative mockup shown until the real screenshot lands. */
  fallback: ReactNode;
  tone?: "light" | "dark";
  sizes?: string;
  className?: string;
}

/** Renders a real product screenshot once `slot.ready` is true; the illustrative mock until then. */
export function ScreenSlot({
  slot,
  fallback,
  tone = "light",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
}: ScreenSlotProps) {
  if (!slot.ready) {
    return (
      <div className={className} data-screen-slot={slot.src}>
        {fallback}
      </div>
    );
  }

  return (
    <figure className={`min-w-0 ${className}`} data-screen-slot={slot.src} data-testid="product-screenshot">
      <a href={slot.src} target="_blank" rel="noopener" className="block rounded-[1.125rem]" aria-label={`${slot.alt} (opens full size)`}>
      <Image
        src={slot.src}
        alt={slot.alt}
        width={slot.width}
        height={slot.height}
        sizes={sizes}
        className={`h-auto w-full rounded-[1.125rem] border ${
          tone === "dark"
            ? "border-white/10 shadow-[0_40px_90px_rgba(0,0,0,0.45)]"
            : "border-border shadow-[0_18px_40px_rgba(48,24,10,0.08)]"
        }`}
      />
      </a>
      <figcaption className={`mt-3 text-xs ${tone === "dark" ? "text-ink-muted" : "text-text-muted"}`}>
        Sample data.
      </figcaption>
    </figure>
  );
}
