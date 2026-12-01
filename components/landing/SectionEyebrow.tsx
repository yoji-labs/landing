import type { ReactNode } from "react";

interface SectionEyebrowProps {
  children: ReactNode;
}

export function SectionEyebrow({ children }: SectionEyebrowProps) {
  return (
    <p className="label inline-flex items-center">
      <span>{children}</span>
    </p>
  );
}
