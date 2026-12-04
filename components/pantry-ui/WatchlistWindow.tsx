import type { ReactNode } from "react";
import { ThreadRow } from "@/components/motion/Reveal";
import { AppWindow, WinHead } from "@/components/pantry-ui/AppWindow";

interface WatchlistItem {
  readonly name: string;
  readonly runway: string;
  readonly onHand: string;
  readonly par: string;
  /** On hand as a share of par, in percent. */
  readonly fill: number;
  readonly note?: string;
  readonly isThread?: boolean;
}

const items: readonly WatchlistItem[] = [
  { name: "Roma tomatoes", runway: "0.8 days left", onHand: "4.5 lb on hand", par: "Par 18 lb", fill: 25, isThread: true },
  { name: "Romaine", runway: "1.1 days left", onHand: "9 heads on hand", par: "Par 24", fill: 37.5 },
  { name: "Fresh mozzarella", runway: "1.4 days left", onHand: "3.2 lb on hand", par: "Par 10 lb", fill: 32, note: "6 lb on order, expected Fri, Dec 4" },
  { name: "00 flour", runway: "6.5 days left", onHand: "42 lb on hand", par: "Par 50 lb", fill: 84 },
];

/** Inventory on hand against par, shortest runway first. */
export function WatchlistWindow() {
  return (
    <AppWindow label="Pantry inventory watchlist, on hand against par" current="Dashboard">
      <div className="win-body is-flush">
        <WinHead
          title="Inventory watchlist"
          sub="As of 12 minutes ago"
          aside="Shortest runway first"
        />
        <div className="list">
          {items.map((item) => {
            const cells: ReactNode = (
              <>
                <div className="prow-top">
                  <span className="line-name">{item.name}</span>
                  <span className="prow-run">{item.runway}</span>
                </div>
                <div className="meter" aria-hidden="true">
                  <i style={{ width: `${item.fill}%` }} />
                </div>
                <div className="prow-sub">
                  <span>{item.onHand}</span>
                  <span>{item.par}</span>
                </div>
                {item.note ? <div className="line-meta">{item.note}</div> : null}
              </>
            );

            return item.isThread ? (
              <ThreadRow key={item.name} className="is-thread">
                {cells}
              </ThreadRow>
            ) : (
              <div key={item.name}>{cells}</div>
            );
          })}
        </div>
      </div>
      <div className="win-foot">
        <span>24 items counted</span>
      </div>
    </AppWindow>
  );
}
