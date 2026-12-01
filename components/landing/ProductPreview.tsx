import { pantryMockData } from "@/content/pantry-content";

interface ProductPreviewProps {
  /** Dark variant sits on espresso bands; the frame itself stays light like the real app. */
  tone?: "light" | "dark";
  className?: string;
}

function NavGlyph({ label, active }: { label: string; active: boolean }) {
  const color = active ? "text-accent" : "text-text-muted/70";
  const common = {
    viewBox: "0 0 20 20",
    className: `h-4 w-4 shrink-0 ${color}`,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    "aria-hidden": true,
  } as const;

  switch (label) {
    case "Overview":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="5" height="5" rx="1.2" />
          <rect x="11" y="4" width="5" height="5" rx="1.2" />
          <rect x="4" y="11" width="5" height="5" rx="1.2" />
          <rect x="11" y="11" width="5" height="5" rx="1.2" />
        </svg>
      );
    case "Forecast":
      return (
        <svg {...common}>
          <path d="M4 14.5 8 10l3 2.5 5-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Inventory":
      return (
        <svg {...common}>
          <path d="M5.5 6.5 10 4l4.5 2.5v7L10 16l-4.5-2.5v-7Z" strokeLinejoin="round" />
          <path d="M5.5 6.5 10 9l4.5-2.5" strokeLinejoin="round" />
        </svg>
      );
    case "Orders":
      return (
        <svg {...common}>
          <path d="M6 4h8v12l-2-1.2-2 1.2-2-1.2L6 16V4Z" strokeLinejoin="round" />
          <path d="M8.5 8h3M8.5 11h3" strokeLinecap="round" />
        </svg>
      );
    case "Variance":
      return (
        <svg {...common}>
          <path d="M5 15V9M10 15V5M15 15v-7" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="3" />
          <path d="M10 4.5v1.2M10 14.3v1.2M15.5 10h-1.2M5.7 10H4.5" strokeLinecap="round" />
        </svg>
      );
  }
}

/** Illustrative mock of the Drop Your Pantry overview screen. Sample data, not a screenshot. */
export function ProductPreview({ tone = "light", className = "" }: ProductPreviewProps) {
  const data = pantryMockData;

  return (
    <figure
      data-testid="product-preview-surface"
      className={`relative min-w-0 max-w-full ${className}`}
    >
      <div
        aria-hidden="true"
        className={`overflow-hidden rounded-[1.125rem] border bg-paper text-left ${
          tone === "dark"
            ? "border-white/10 shadow-[0_40px_90px_rgba(0,0,0,0.45)]"
            : "border-border shadow-[0_30px_70px_rgba(48,24,10,0.12)]"
        }`}
      >
        <div className="flex items-center gap-3 border-b border-border/70 bg-surface px-4 py-2.5">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
          </span>
          <span className="truncate text-xs font-medium text-text-muted">
            {data.appName} · {data.location}
          </span>
        </div>

        <div className="grid min-w-0 md:grid-cols-[9.5rem_minmax(0,1fr)]">
          <div
            className="flex min-w-0 gap-1 overflow-hidden border-b border-border/70 bg-surface-soft/70 p-2.5 md:flex-col md:border-b-0 md:border-r"
          >
            {data.sidebar.map((item) => {
              const active = item === "Overview";
              return (
                <span
                  key={item}
                  className={`flex shrink-0 items-center gap-2 rounded-lg px-2.5 py-2 text-[0.8125rem] ${
                    active ? "bg-[#fdeee4] font-semibold text-accent" : "font-medium text-text-muted"
                  }`}
                >
                  <NavGlyph label={item} active={active} />
                  {item}
                </span>
              );
            })}
          </div>

          <div className="min-w-0 space-y-3 p-3.5 sm:p-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-[0.95rem] font-bold tracking-[-0.02em] text-text-strong">
                  Thursday prep
                </p>
                <p className="text-xs text-text-muted">Forecast: 142 covers tonight</p>
              </div>
              <span className="rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-white">
                Review orders
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {data.summary.map((metric) => (
                <div key={metric.label} className="rounded-lg border border-border/70 bg-surface px-2.5 py-2">
                  <p className="text-[0.6875rem] text-text-muted">{metric.label}</p>
                  <p className="mt-0.5 text-base font-bold tracking-[-0.02em] text-text-strong sm:text-lg">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
              <div className="min-w-0 rounded-lg border border-border/70 bg-surface">
                <p className="border-b border-border/60 px-3 py-2 text-xs font-semibold text-text-strong">
                  Below par before Friday
                </p>
                <ul className="divide-y divide-border/50">
                  {data.inventory.map((row) => (
                    <li
                      key={row.item}
                      className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-3 py-2 text-xs"
                    >
                      <span className="min-w-0">
                        <span className="block truncate font-medium text-text-strong">{row.item}</span>
                        <span className="block truncate text-[0.6875rem] text-text-muted">
                          {row.onHand} on hand · par {row.par}
                        </span>
                      </span>
                      <span
                        className={`rounded-md px-1.5 py-0.5 text-[0.6875rem] font-semibold ${
                          row.status === "low" ? "bg-[#fdeee4] text-accent-strong" : "bg-herb-soft text-herb"
                        }`}
                      >
                        {row.status === "low" ? "Low" : "OK"}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="hidden min-w-0 rounded-lg border border-border/70 bg-surface sm:block">
                <p className="border-b border-border/60 px-3 py-2 text-xs font-semibold text-text-strong">
                  Draft order · {data.draftOrder.supplier}
                </p>
                <ul className="space-y-1.5 px-3 py-2.5 text-xs">
                  {data.draftOrder.lines.map((line) => (
                    <li key={line.label} className="flex justify-between gap-2">
                      <span className="truncate text-text-muted">{line.label}</span>
                      <span className="font-semibold text-text-strong">{line.value}</span>
                    </li>
                  ))}
                  <li className="flex justify-between gap-2 border-t border-border/60 pt-1.5">
                    <span className="text-text-muted">Est. total</span>
                    <span className="font-semibold text-text-strong">{data.draftOrder.total}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption
        className={`mt-3 text-xs ${tone === "dark" ? "text-ink-muted" : "text-text-muted"}`}
      >
        Illustrative mockup with sample data. Product screenshots coming soon.
      </figcaption>
    </figure>
  );
}
