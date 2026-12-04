import type { CSSProperties, ReactNode } from "react";
import { GrowBar, ThreadRow } from "@/components/motion/Reveal";
import { AppWindow, WinHead } from "@/components/pantry-ui/AppWindow";

interface MenuItemForecast {
  readonly name: string;
  readonly today: number;
  readonly tomorrow: number;
  /** Mon to Sun as a share of the week's peak; the last three days are forecast. */
  readonly week: readonly number[];
  readonly isThread?: boolean;
}

const FORECAST_FROM = 4;

const items: readonly MenuItemForecast[] = [
  { name: "Margherita pizza", today: 64, tomorrow: 92, week: [44, 48, 53, 59, 85, 100, 72], isThread: true },
  { name: "Rigatoni bolognese", today: 48, tomorrow: 61, week: [50, 46, 58, 66, 84, 100, 70] },
  { name: "Caesar salad", today: 45, tomorrow: 54, week: [62, 58, 66, 76, 92, 100, 80] },
  { name: "Chicken parmesan", today: 31, tomorrow: 38, week: [48, 52, 50, 70, 86, 100, 64] },
  { name: "Tiramisu", today: 22, tomorrow: 33, week: [36, 40, 44, 56, 84, 100, 60] },
];

/** Tomorrow's forecast for each menu item, with its week so far. */
export function MenuForecastWindow() {
  return (
    <AppWindow label="Pantry forecast by menu item for tomorrow" current="Forecast">
      <div className="win-body is-flush">
        <WinHead
          title="Tomorrow by menu item"
          sub="Fri, Dec 4, with each item's week so far"
          aside="Portions"
        />
        <div className="list">
          {items.map((item, row) => {
            const cells: ReactNode = (
              <>
                <div>
                  <div className="line-name">{item.name}</div>
                  <div className="line-meta">{item.today} today</div>
                </div>
                <span className="spark" aria-hidden="true">
                  {item.week.map((height, day) => (
                    <GrowBar
                      key={day}
                      className={day >= FORECAST_FROM ? "is-next" : undefined}
                      delay={0.3 + row * 0.04 + day * 0.03}
                      style={{ "--h": `${height}%` } as CSSProperties}
                    />
                  ))}
                </span>
                <b className="frow-val">{item.tomorrow}</b>
              </>
            );

            return item.isThread ? (
              <ThreadRow key={item.name} className="frow is-thread" delay={0.75}>
                {cells}
              </ThreadRow>
            ) : (
              <div key={item.name} className="frow">
                {cells}
              </div>
            );
          })}
        </div>
      </div>
      <div className="win-foot">
        <span>Updated 6:00 AM</span>
      </div>
    </AppWindow>
  );
}
