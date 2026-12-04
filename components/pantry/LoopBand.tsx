import { Reveal } from "@/components/motion/Reveal";
import { DetailSheet, Rows } from "@/components/pantry-ui/AppWindow";
import { MenuForecastWindow } from "@/components/pantry-ui/MenuForecastWindow";
import { WatchlistWindow } from "@/components/pantry-ui/WatchlistWindow";

/** Forecast and par levels, side by side on the warm dark band. */
export function LoopBand() {
  return (
    <section className="loop-band on-dark" id="loop" aria-label="Forecast and par levels">
      {/* photo-slot: kitchen-line-service | 21:9 | full-bleed across the top of this band, above both columns */}
      <div className="shell loop-pair">
        <article className="loop-col">
          <Reveal rise className="scene-copy">
            <h2>Forecast demand per menu item</h2>
            <p>
              Pantry reads your POS sales history to learn how each dish moves across weekdays,
              weekends, and recent shifts. Before prep starts, you see what the kitchen is likely
              to sell instead of guessing from last week&apos;s memory.
            </p>
          </Reveal>
          <Reveal className="comp comp-stack">
            <MenuForecastWindow />
            <DetailSheet title="Margherita pizza" sub="Fri, Dec 4">
              <div className="sheet-figure">
                <b>92</b>
                <span>portions expected</span>
              </div>
              <Rows
                items={[
                  ["Likely range", "84 to 101"],
                  ["Last four Fridays", "88, 79, 95, 90"],
                ]}
              />
            </DetailSheet>
          </Reveal>
        </article>

        <article className="loop-col">
          <Reveal rise className="scene-copy">
            <h2>Par levels that follow the forecast</h2>
            <p>
              Static clipboard pars over-order on slow weeks and run dry on busy ones. Pantry
              recalculates ingredient par levels from expected menu demand and tracks every
              item&apos;s on-hand runway in one calm view.
            </p>
          </Reveal>
          <Reveal className="comp comp-stack is-left">
            <WatchlistWindow />
            <DetailSheet title="Roma tomatoes" sub="Par level updated this morning">
              <div className="sheet-figure">
                <b>18 lb</b>
                <span>was 14 lb</span>
              </div>
              <p className="sheet-note">
                Raised for the weekend. The forecast calls for 200 Margherita pizzas across Friday
                and Saturday.
              </p>
            </DetailSheet>
          </Reveal>
        </article>
      </div>
    </section>
  );
}
