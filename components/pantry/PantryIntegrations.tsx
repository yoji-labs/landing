import { pantryContent } from "@/content/pantry-content";

const statusStyle = {
  available: { label: "Available", className: "bg-herb-soft text-herb" },
  "in-progress": { label: "In progress", className: "bg-[#fbeccc] text-[#7a4e06]" },
  "not-supported": { label: "Not supported", className: "bg-surface-strong text-text-muted" },
} as const;

export function PantryIntegrations() {
  const { integrations } = pantryContent;

  return (
    <section aria-labelledby="pantry-integrations-title" className="border-t border-border/70">
      <div className="container-shell grid gap-12 py-20 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16 lg:py-28">
        <div>
          <p className="label">{integrations.label}</p>
          <h2 id="pantry-integrations-title" className="display-md mt-4 max-w-[14ch]">
            {integrations.title}
          </h2>
        </div>
        <div className="grid min-w-0 gap-10 md:grid-cols-2">
          {integrations.groups.map((group) => (
            <div key={group.title} className="min-w-0">
              <h3 className="border-b-2 border-text-strong pb-3 text-lg tracking-[-0.02em]">{group.title}</h3>
              <ul className="divide-y divide-border">
                {group.rows.map((row) => {
                  const status = statusStyle[row.status];
                  return (
                    <li key={row.name} className="py-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-text-strong">{row.name}</span>
                        <span className={`rounded-md px-2 py-0.5 text-xs font-semibold ${status.className}`}>
                          {status.label}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-6 text-text-muted">{row.note}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
