import { Reveal, RevealItem } from "@/components/motion/Reveal";

export function PositioningBand() {
  return (
    <section className="positioning-band" id="positioning" aria-labelledby="positioning-heading">
      <div className="shell">
        <Reveal rise className="positioning-header">
          <h2 id="positioning-heading">Built for the loop you actually need</h2>
          <p>Different kitchens need different tools. Here is where Pantry fits.</p>
        </Reveal>

        <Reveal className="positioning-columns">
          <RevealItem as="article" className="positioning-col">
            <h3>Broad back-office suites</h3>
            <p>
              Platforms like Restaurant365 and MarketMan are built for larger restaurant groups
              that want accounting, payroll, scheduling, and multi-unit back-office management
              consolidated into one comprehensive system.
            </p>
          </RevealItem>

          <RevealItem as="article" className="positioning-col pantry-col" delay={0.12}>
            <h3>Pantry by YojiLabs</h3>
            <p>
              Pantry is the focused forecast-to-order loop for independent operators with one to
              five locations. It works quietly alongside your existing POS and current suppliers so
              you can forecast demand, set pars, approve orders, and watch weekly variance without
              replacing the rest of your stack.
            </p>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
