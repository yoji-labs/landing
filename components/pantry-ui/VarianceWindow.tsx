import type { ReactNode } from "react";
import { ThreadRow } from "@/components/motion/Reveal";
import { AppWindow, WinHead } from "@/components/pantry-ui/AppWindow";

interface VarianceAlert {
  readonly kind: string;
  readonly week: string;
  readonly note: string;
  readonly isThread?: boolean;
}

const alerts: readonly VarianceAlert[] = [
  { kind: "Cost change", week: "Week of Nov 23", note: "Roma tomatoes. Vendor pack change.", isThread: true },
  { kind: "Waste spike", week: "Week of Nov 23", note: "Open. No root cause yet." },
  { kind: "Over-order", week: "Week of Nov 16", note: "Investigating. Forecast event." },
  { kind: "Under-order", week: "Week of Nov 9", note: "Dismissed. Counting error." },
];

/** Cost, ordering and waste variances for the location, newest first. */
export function VarianceWindow() {
  return (
    <AppWindow label="Pantry variance alerts for this location" current="Variance">
      <div className="win-body is-flush">
        <WinHead title="Variance alerts" sub="Cost, ordering, and waste variances, newest first" />
        <div className="list">
          {alerts.map((alert) => {
            const cells: ReactNode = (
              <>
                <div className="vrow-top">
                  <span className="line-name">{alert.kind}</span>
                  <span className="vrow-week">{alert.week}</span>
                </div>
                <div className="line-meta">{alert.note}</div>
              </>
            );

            return alert.isThread ? (
              <ThreadRow key={alert.kind} className="is-thread">
                {cells}
              </ThreadRow>
            ) : (
              <div key={alert.kind}>{cells}</div>
            );
          })}
        </div>
      </div>
      <div className="win-foot">
        <span>4 alerts in 4 weeks</span>
      </div>
    </AppWindow>
  );
}
