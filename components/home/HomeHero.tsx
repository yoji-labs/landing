import Link from "next/link";
import { Button } from "@/components/ui/button";
import { routes } from "@/content/site-content";

export function HomeHero() {
  return (
    <section className="home-hero">
      <div className="shell">
        <div className="hero-copy">
          <h1>Operations software for small businesses, built by the people you talk to.</h1>
          <p>
            YojiLabs is a small software studio. We learn how your team runs its day, then build
            the tools that fit it.
          </p>
          <div className="hero-actions">
            <Button asChild>
              <Link href={routes.startProject}>Start a project</Link>
            </Button>
            <Button asChild variant="link" size="text">
              <Link href={routes.pantry}>See Pantry for restaurants</Link>
            </Button>
          </div>
        </div>
      </div>
      {/* photo-slot: hero-owner | 4:5 | fills the amber block right of the headline and replaces the word list */}
      <div className="hero-plate">
        <ul className="plate-list" aria-label="What we build">
          <li>Ordering</li>
          <li>Scheduling</li>
          <li>Back-office tools</li>
          <li>Automation</li>
        </ul>
      </div>
    </section>
  );
}
