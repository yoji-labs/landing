import { pantryAppUrl, pantryDefinition, routes } from "@/content/site-content";
import { siteConfig } from "@/lib/site-config";

type JsonLdValue = Record<string, unknown>;

const organizationId = `${siteConfig.urls.siteUrl}#organization`;
const pantryId = `${new URL(routes.pantry, siteConfig.urls.siteUrl).toString()}#software`;

function absolute(path: string) {
  return new URL(path, siteConfig.urls.siteUrl).toString();
}

function JsonLdScript({ data }: { data: JsonLdValue }) {
  // JSON-LD is emitted as a plain script; escape "<" so content can't close the tag.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function OrganizationJsonLd() {
  const organization: JsonLdValue = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    url: siteConfig.urls.siteUrl,
    logo: absolute(siteConfig.brand.logo),
    email: siteConfig.contactEmail,
    description: siteConfig.description,
    sameAs: siteConfig.socialProfiles,
    knowsAbout: [
      "Operations software for small businesses",
      "Restaurant demand forecasting",
      "Inventory and supplier ordering",
      "Internal tools",
      "Workflow automation",
    ],
    brand: { "@type": "Brand", name: "Pantry by YojiLabs", url: absolute(routes.pantry) },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: siteConfig.contactEmail,
      url: absolute(routes.contact),
    },
  };

  const website: JsonLdValue = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.urls.siteUrl}#website`,
    url: siteConfig.urls.siteUrl,
    name: siteConfig.name,
    publisher: { "@id": organizationId },
  };

  return (
    <>
      <JsonLdScript data={organization} />
      <JsonLdScript data={website} />
    </>
  );
}

/** Describes Pantry as the studio's product. No price or rating: neither is published. */
export function PantrySoftwareJsonLd() {
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "@id": pantryId,
        name: "Pantry",
        alternateName: "Pantry by YojiLabs",
        description: pantryDefinition,
        url: absolute(routes.pantry),
        installUrl: pantryAppUrl,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Restaurant demand forecasting and inventory ordering",
        operatingSystem: "Web",
        featureList: [
          "Demand forecast per menu item from POS sales history",
          "Par levels recalculated from the forecast",
          "Supplier purchase orders drafted for manager approval",
          "Weekly food cost and variance reporting",
        ],
        audience: {
          "@type": "BusinessAudience",
          audienceType: "Independent restaurants with one to five locations",
        },
        publisher: { "@id": organizationId },
      }}
    />
  );
}

interface BreadcrumbItem {
  name: string;
  path: string;
}

export function BreadcrumbJsonLd({ items }: { items: readonly BreadcrumbItem[] }) {
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: absolute(item.path),
        })),
      }}
    />
  );
}
