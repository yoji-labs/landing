import Image from "next/image";
import Link from "next/link";
import { routes } from "@/content/site-content";
import { siteConfig } from "@/lib/site-config";

interface SiteFooterProps {
  /** The Pantry page adds a way back to the studio. */
  variant?: "studio" | "pantry";
}

export function SiteFooter({ variant = "studio" }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-brand">
          <Image src={siteConfig.brand.symbol} alt="" width={20} height={20} />
          <span>&copy;2026 {siteConfig.name}</span>
        </div>
        <nav className="footer-links" aria-label="Footer">
          {variant === "pantry" ? <Link href={routes.home}>YojiLabs Studio</Link> : null}
          <Link href={routes.contact}>Contact</Link>
          <Link href={routes.privacy}>Privacy</Link>
          <Link href={routes.terms}>Terms</Link>
        </nav>
      </div>
    </footer>
  );
}
