import { siteContent } from "@/content/site-content";

export function HowWeWork() {
  const { howWeWork } = siteContent.home;

  return (
    <section id="how-we-work" aria-labelledby="how-we-work-title" className="page-section band-oat">
      <div className="container-shell py-20 lg:py-28">
        <div className="max-w-[40rem]">
          <p className="label">{howWeWork.label}</p>
          <h2 id="how-we-work-title" className="display-md mt-4">
            {howWeWork.title}
          </h2>
          <p className="mt-5 leading-7 text-text-muted">{howWeWork.description}</p>
        </div>

        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {howWeWork.process.map((step, index) => (
            <li key={step.id} className="border-t-2 border-text-strong pt-5">
              <span aria-hidden="true" className="display-text text-5xl font-bold tracking-[-0.05em] text-accent">
                {index + 1}
              </span>
              <h3 className="mt-4 text-xl tracking-[-0.025em]">{step.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-6 text-text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
