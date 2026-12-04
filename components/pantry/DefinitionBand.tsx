import { Reveal } from "@/components/motion/Reveal";
import { pantryDefinition } from "@/content/site-content";

export function DefinitionBand() {
  return (
    <section className="definition-band" aria-label="About Pantry">
      <Reveal rise className="shell">
        <p className="definition-text">{pantryDefinition}</p>
      </Reveal>
    </section>
  );
}
