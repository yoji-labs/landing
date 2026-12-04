import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ForecastWeekWindow } from "@/components/pantry-ui/ForecastWeekWindow";
import { PhoneOrder } from "@/components/pantry-ui/PhoneOrder";
import { Button } from "@/components/ui/button";
import { pantryAppUrl, routes } from "@/content/site-content";

export function PantryHero() {
  return (
    <section className="pantry-hero">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <h1>Forecast demand. Approve the order. Get back to service.</h1>
          <p>
            Pantry by YojiLabs turns your POS sales history into menu-item forecasts, daily par
            levels, and supplier purchase orders for independent restaurants with one to five
            locations.
          </p>
          <div className="hero-actions">
            <Button asChild>
              <Link href={routes.backtestRequest}>Request a free forecast backtest</Link>
            </Button>
            <Button asChild variant="outline">
              <a href={pantryAppUrl}>Open the app</a>
            </Button>
          </div>
        </div>

        {/* photo-slot: hero-owner | 4:5 | sits behind the forecast screen, left of the phone */}
        <Reveal className="comp comp-side comp-hero">
          <ForecastWeekWindow />
          <PhoneOrder />
        </Reveal>
      </div>
    </section>
  );
}
