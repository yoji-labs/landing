import { pantryContent } from "@/content/pantry-content";

export function PantryFeatures() {
  const { features } = pantryContent;

  return (
    <section aria-labelledby="pantry-features-title" className="container-shell py-20 lg:py-28">
      <p className="label">{features.label}</p>
      <h2 id="pantry-features-title" className="display-md mt-4">
        {features.title}
      </h2>
      <ul className="ruled-grid mt-12 sm:grid-cols-2 lg:grid-cols-4">
        {features.items.map((feature) => (
          <li key={feature.title} className="bg-paper/60 p-6">
            <h3 className="text-lg tracking-[-0.02em]">{feature.title}</h3>
            <p className="mt-2 text-[0.9375rem] leading-6 text-text-muted">{feature.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
