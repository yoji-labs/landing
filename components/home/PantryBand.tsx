import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { OrderWindow } from "@/components/pantry-ui/OrderWindow";
import { PhoneOrder } from "@/components/pantry-ui/PhoneOrder";
import { Button } from "@/components/ui/button";
import { routes } from "@/content/site-content";

export function PantryBand() {
  return (
    <section className="pantry-band on-dark" id="work" aria-labelledby="pantry-heading">
      <div className="shell">
        <Reveal rise className="pantry-header">
          <h2 id="pantry-heading">Pantry by YojiLabs</h2>
          <div className="pantry-header-right">
            <p>
              Our flagship product for independent restaurants with one to five locations. Pantry
              turns POS sales history into menu forecasts, par levels, and supplier orders ready
              for a manager to approve.
            </p>
            <Button asChild variant="onDark">
              <Link href={routes.pantry}>Explore Pantry</Link>
            </Button>
          </div>
        </Reveal>

        {/* photo-slot: office-ordering | 3:2 | sits above the order screen, full container width */}
        <Reveal className="comp comp-side comp-order">
          <OrderWindow selected="northside" className="win-roomy" />
          <PhoneOrder />
        </Reveal>
      </div>
    </section>
  );
}
