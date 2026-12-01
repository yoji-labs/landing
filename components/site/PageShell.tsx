import type { ReactNode } from "react";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { LandingHeader } from "@/components/landing/LandingHeader";
import type { LinkDefinition } from "@/types/site";

interface PageShellProps {
  children: ReactNode;
  /** Overrides the header's primary call to action, e.g. the backtest offer on product pages. */
  headerCta?: LinkDefinition;
  before?: ReactNode;
}

export function PageShell({ children, headerCta, before }: PageShellProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {before}
      <LandingHeader cta={headerCta} />
      <main id="main">{children}</main>
      <LandingFooter />
    </div>
  );
}
