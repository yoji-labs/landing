import Image from "next/image";
import type { ReactNode } from "react";
import type { PantryScreenSlot } from "@/content/pantry-content";

interface ScreenSlotProps {
  slot: PantryScreenSlot;
  /** Illustrative mockup shown until the real screenshot lands. */
  fallback: ReactNode;
  className?: string;
}

/** Renders a real product screenshot once `slot.ready` is true; the illustrative mock until then. */
export function ScreenSlot({ slot, fallback, className = "" }: ScreenSlotProps) {
  if (!slot.ready) {
    return <div className={className} data-screen-slot={slot.src}>{fallback}</div>;
  }

  return (
    <div className={className} data-screen-slot={slot.src}>
      <Image
        src={slot.src}
        alt={slot.alt}
        width={2400}
        height={1600}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="h-auto w-full rounded-[1.125rem] border border-border"
      />
    </div>
  );
}
