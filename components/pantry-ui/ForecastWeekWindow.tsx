import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { FadeIn, GrowBar } from "@/components/motion/Reveal";
import { AppWindow, Rows, WinHead } from "@/components/pantry-ui/AppWindow";

interface ForecastDay {
  readonly day: string;
  readonly sales: string;
  /** Bar heights as a share of the chart, in percent. */
  readonly forecast: number;
  readonly actual?: number;
  readonly when: "past" | "today" | "ahead";
}

const week: readonly ForecastDay[] = [
  { day: "Mon", sales: "$5.9k", forecast: 57, actual: 56, when: "past" },
  { day: "Tue", sales: "$6.2k", forecast: 57, actual: 59, when: "past" },
  { day: "Wed", sales: "$7.3k", forecast: 67, actual: 70, when: "past" },
  { day: "Thu", sales: "$8.4k", forecast: 80, when: "today" },
  { day: "Fri", sales: "$9.6k", forecast: 91, when: "ahead" },
  { day: "Sat", sales: "$10.1k", forecast: 96, when: "ahead" },
  { day: "Sun", sales: "$7.4k", forecast: 70, when: "ahead" },
];

/** The week's sales forecast; the bars grow once when the window first shows. */
export function ForecastWeekWindow() {
  return (
    <AppWindow label="Pantry forecast screen for this week" current="Forecast">
      <div className="win-body">
        <WinHead
          title="Forecast"
          sub="Sales this week, from your POS history"
          aside="Nov 30 to Dec 6"
        />
        <div className="chart" aria-hidden="true">
          {week.map((entry, index) => {
            const barDelay = 0.25 + index * 0.05;
            const vars = {
              "--f": `${entry.forecast}%`,
              ...(entry.actual ? { "--a": `${entry.actual}%` } : null),
            } as CSSProperties;

            return (
              <div
                key={entry.day}
                className={cn(
                  "chart-day",
                  entry.when === "past" && "is-past",
                  entry.when === "today" && "is-today",
                )}
                style={vars}
              >
                <div className="chart-track">
                  <GrowBar className="chart-f" delay={barDelay} />
                  {entry.actual ? <FadeIn className="chart-a" delay={barDelay + 0.55} /> : null}
                  <FadeIn className="chart-val" delay={barDelay + 0.45}>
                    {entry.sales}
                  </FadeIn>
                </div>
                <span className="chart-lab">{entry.day}</span>
              </div>
            );
          })}
        </div>
        <div className="chart-legend">
          <span className="key">
            <i />
            Forecast
          </span>
          <span className="key">
            <i className="k-actual" />
            Actual
          </span>
        </div>
        <Rows
          items={[
            ["Tomorrow, Fri Dec 4", "$9,600 expected"],
            ["Top seller tomorrow", "Margherita pizza, 92"],
          ]}
        />
      </div>
    </AppWindow>
  );
}
