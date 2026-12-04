import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { pantryAppUrl, routes } from "@/content/site-content";

export function BacktestBand() {
  return (
    <section className="backtest-band" id="backtest" aria-labelledby="backtest-heading">
      {/* photo-slot: dining-room-before-open | 21:9 | full-bleed directly above this band */}
      <Reveal rise className="shell backtest-layout">
        <div className="backtest-content">
          <h2 id="backtest-heading">Request a free forecast backtest</h2>
          <p>
            Share a recent export of your POS sales history and we will run Pantry&apos;s forecast
            against your past weeks so you can inspect the accuracy on your own menu. Free, with no
            contract.
          </p>
        </div>
        <div className="backtest-actions">
          <Button asChild className="max-sm:w-full">
            <Link href={routes.backtestRequest}>Request a free forecast backtest</Link>
          </Button>
          <Button asChild variant="outline" className="max-sm:w-full">
            <a href={pantryAppUrl}>Open the app</a>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
