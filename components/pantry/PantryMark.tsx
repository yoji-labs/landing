import { PRODUCT_NAME } from "@/content/site-content";

interface PantryMarkProps {
  tone?: "light" | "dark";
  className?: string;
}

/** Text lockup for the product until a dedicated product logo exists. */
export function PantryMark({ tone = "light", className = "" }: PantryMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" fill="#d35f39" />
        <path d="M8 9.5h8M8 13h8M8 16.5h5" stroke="#fffdf8" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <span
        className={`display-text text-[1.0625rem] font-bold tracking-[-0.025em] ${
          tone === "dark" ? "text-ink-text" : "text-text-strong"
        }`}
      >
        {PRODUCT_NAME}
      </span>
    </span>
  );
}
