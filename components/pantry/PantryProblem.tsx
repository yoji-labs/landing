import { pantryContent } from "@/content/pantry-content";

export function PantryProblem() {
  const { problem } = pantryContent;

  return (
    <section aria-labelledby="pantry-problem-title" className="container-shell py-20 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <p className="label">{problem.label}</p>
          <h2 id="pantry-problem-title" className="display-md mt-4 max-w-[13ch]">
            {problem.title}
          </h2>
          <p className="mt-5 max-w-[30rem] leading-7 text-text-muted">{problem.intro}</p>
        </div>
        <ul className="ruled-grid sm:grid-cols-2">
          {problem.items.map((item) => (
            <li key={item.title} className="bg-paper/60 p-6">
              <h3 className="text-xl tracking-[-0.025em]">{item.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-6 text-text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
