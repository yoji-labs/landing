import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

interface RoutePageProps {
  title: string;
  lead: ReactNode;
  children: ReactNode;
}

/** Shared frame for the form and legal routes: site chrome, one h1, a lead, then the content. */
export function RoutePage({ title, lead, children }: RoutePageProps) {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="route-page">
          <div className="shell">
            <div className="route-intro">
              <h1>{title}</h1>
              <p>{lead}</p>
            </div>
            {children}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
