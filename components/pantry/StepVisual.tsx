import { MiniBarChart, MiniLineChart, StatusMeter } from "@/components/landing/DemoCharts";
import { pantryMockData, type PantryStep } from "@/content/pantry-content";

function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <figure className="min-w-0 rounded-[0.875rem] border border-border bg-paper p-4">
      <figcaption className="mb-3 flex items-baseline justify-between gap-3 text-xs">
        <span className="font-semibold text-text-strong">{title}</span>
        <span className="text-text-muted">Illustrative</span>
      </figcaption>
      {children}
    </figure>
  );
}

/** Small illustrative visual for each step of the product flow. Sample data only. */
export function StepVisual({ id }: { id: PantryStep["id"] }) {
  const data = pantryMockData;

  if (id === "forecast") {
    return (
      <Frame title="Short rib, portions forecast this week">
        <MiniLineChart ariaLabel="Illustrative daily forecast" chartId="step-forecast" points={data.forecastWeek} showValues={false} />
      </Frame>
    );
  }

  if (id === "par") {
    return (
      <Frame title="On hand against Friday's par">
        <StatusMeter ariaLabel="Illustrative stock on hand against par" items={data.parMeter} />
      </Frame>
    );
  }

  if (id === "order") {
    return (
      <Frame title={`Draft PO, ${data.draftOrder.supplier}`}>
        <ul className="divide-y divide-border/60 text-sm">
          {data.ticket.lines.slice(0, 4).map((line) => (
            <li key={line.item} className="flex items-center justify-between gap-3 py-2">
              <span className="truncate text-text-strong">{line.item}</span>
              <span
                className={`tabular-nums font-semibold ${line.order === "-" ? "text-text-muted" : "text-accent-strong"}`}
              >
                {line.order === "-" ? "Covered" : line.order}
              </span>
            </li>
          ))}
        </ul>
      </Frame>
    );
  }

  return (
    <Frame title="Usage variance, % of food cost">
      <MiniBarChart ariaLabel="Illustrative weekly usage variance" points={data.varianceWeeks} valueSuffix="%" />
    </Frame>
  );
}
