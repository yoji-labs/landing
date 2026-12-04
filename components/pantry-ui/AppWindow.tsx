import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { RevealItem } from "@/components/motion/Reveal";
import { appContext, appTabs, type AppTab } from "@/components/pantry-ui/sample-data";

interface AppWindowProps {
  /** Describes the screen for assistive tech; the window is one labelled group. */
  label: string;
  current: AppTab;
  className?: string;
  children: ReactNode;
}

/** A Pantry app window: the header every screen shares, then the screen itself. */
export function AppWindow({ label, current, className, children }: AppWindowProps) {
  return (
    <RevealItem className={cn("win ui", className)} role="group" aria-label={label}>
      <div className="win-bar">
        <AppName />
        <span className="win-nav">
          {appTabs.map((tab) => (
            <span key={tab} className={tab === current ? "is-current" : undefined}>
              {tab}
            </span>
          ))}
        </span>
        <AppWhere />
      </div>
      {children}
    </RevealItem>
  );
}

export function AppName() {
  return (
    <span className="app-name">
      <i className="app-mark" />
      Pantry
    </span>
  );
}

export function AppWhere() {
  return (
    <span className="win-where">
      <b>{appContext.location}</b>
      <span>{appContext.date}</span>
    </span>
  );
}

interface WinHeadProps {
  title: string;
  sub: string;
  aside?: string;
}

export function WinHead({ title, sub, aside }: WinHeadProps) {
  return (
    <div className="win-head">
      <div>
        <div className="win-title">{title}</div>
        <div className="win-sub">{sub}</div>
      </div>
      {aside ? <span className="win-aside">{aside}</span> : null}
    </div>
  );
}

interface DetailSheetProps {
  title: string;
  sub: string;
  children: ReactNode;
}

/** The one detail that opens from a window; it arrives a beat after the window. */
export function DetailSheet({ title, sub, children }: DetailSheetProps) {
  return (
    <RevealItem className="sheet ui" delay={0.35}>
      <div className="sheet-title">{title}</div>
      <div className="sheet-sub">{sub}</div>
      {children}
    </RevealItem>
  );
}

export function Rows({ items }: { items: ReadonlyArray<readonly [label: string, value: string]> }) {
  return (
    <div className="rows">
      {items.map(([label, value]) => (
        <div key={label} className="row">
          <span>{label}</span>
          <b>{value}</b>
        </div>
      ))}
    </div>
  );
}
