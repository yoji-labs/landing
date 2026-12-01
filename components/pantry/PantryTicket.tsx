import { pantryMockData } from "@/content/pantry-content";

/** A suggested purchase order styled as a thermal kitchen ticket. Illustrative sample data. */
export function PantryTicket({ className = "" }: { className?: string }) {
  const { ticket } = pantryMockData;

  return (
    <figure className={`min-w-0 ${className}`} data-testid="pantry-ticket">
      <div className="ticket px-5 pb-5 pt-6 sm:px-6">
        <div className="flex items-baseline justify-between gap-4 border-b border-dashed border-[#2a211a]/35 pb-3">
          <p className="text-[0.9375rem] font-bold">{ticket.title}</p>
          <p className="text-[#2a211a]/70">{ticket.delivery}</p>
        </div>
        <p className="mt-3 text-[#2a211a]/70">{ticket.supplier}</p>

        <table className="mt-3 w-full border-collapse text-left">
          <caption className="sr-only">
            Illustrative suggested order: forecast need, stock on hand, and quantity to order
          </caption>
          <thead>
            <tr className="text-[0.75rem] text-[#2a211a]/60">
              <th scope="col" className="pb-1.5 font-normal">Item</th>
              <th scope="col" className="pb-1.5 text-right font-normal">Need</th>
              <th scope="col" className="pb-1.5 text-right font-normal">Have</th>
              <th scope="col" className="pb-1.5 text-right font-normal">Order</th>
            </tr>
          </thead>
          <tbody>
            {ticket.lines.map((line) => (
              <tr key={line.item} className="align-baseline">
                <th scope="row" className="max-w-[9rem] truncate py-1 pr-2 font-normal">
                  {line.item}
                </th>
                <td className="py-1 pl-2 text-right tabular-nums">{line.need}</td>
                <td className="py-1 pl-2 text-right tabular-nums">{line.onHand}</td>
                <td
                  className={`py-1 pl-2 text-right font-bold tabular-nums ${
                    line.order === "-" ? "text-[#2a211a]/45" : "text-accent-strong"
                  }`}
                >
                  {line.order}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-3 flex items-baseline justify-between border-t border-dashed border-[#2a211a]/35 pt-3">
          <span>Est. total</span>
          <span className="font-bold tabular-nums">{ticket.total}</span>
        </div>
        <p className="mt-4 text-center text-[0.75rem] text-[#2a211a]/55">
          Review, adjust, approve.
        </p>
      </div>
      <figcaption className="mt-5 text-xs text-ink-muted">
        Illustrative ticket with sample data.
      </figcaption>
    </figure>
  );
}
