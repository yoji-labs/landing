import { Reveal } from "@/components/motion/Reveal";
import { DetailSheet, Rows } from "@/components/pantry-ui/AppWindow";
import { OrderWindow } from "@/components/pantry-ui/OrderWindow";
import { VarianceWindow } from "@/components/pantry-ui/VarianceWindow";

/** Orders and weekly variance, alternating sides on oat. */
export function LoopRows() {
  return (
    <section className="loop-rows" aria-label="Orders and weekly variance">
      <div className="shell">
        <article className="scene-row">
          <Reveal rise className="scene-copy">
            <h2>Supplier orders drafted for your review</h2>
            <p>
              Before delivery cutoff, Pantry builds clean purchase orders grouped by supplier. A
              manager checks the quantities, edits anything by hand, and approves the order, so
              the final call stays with the kitchen.
            </p>
          </Reveal>
          {/* photo-slot: back-door-delivery | 3:2 | sits under the copy, left of the order screen */}
          <Reveal className="comp comp-stack comp-why">
            <OrderWindow selected="valley" />
            <DetailSheet title="Roma tomatoes" sub="Why 14 lb">
              <Rows
                items={[
                  ["Par level", "18 lb"],
                  ["On hand", "4.5 lb"],
                  ["Order", "14 lb"],
                ]}
              />
            </DetailSheet>
          </Reveal>
        </article>

        <article className="scene-row is-flipped">
          {/* photo-slot: office-ordering | 3:2 | sits under the copy, right of the variance screen */}
          <Reveal className="comp comp-stack">
            <VarianceWindow />
            <DetailSheet title="Week of Nov 23" sub="Food cost">
              <div className="sheet-figure">
                <b>31.4%</b>
                <span>1.6 points over projected</span>
              </div>
              <p className="sheet-note">
                Most of the gap is Roma tomatoes after a supplier pack change on Tuesday. Dry
                goods and basil stayed on target.
              </p>
            </DetailSheet>
          </Reveal>
          <Reveal rise className="scene-copy">
            <h2>Weekly food cost and variance, clearly explained</h2>
            <p>
              Each week, Pantry compares what came through the back door against what rang through
              the POS. You get a plain-language look at cost shifts and usage variance without
              building spreadsheets on your day off.
            </p>
          </Reveal>
        </article>
      </div>
    </section>
  );
}
