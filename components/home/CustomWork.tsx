export function CustomWork() {
  return (
    <section className="custom-work" aria-labelledby="custom-heading">
      <div className="shell">
        <div className="custom-top">
          <div className="section-intro">
            <h2 id="custom-heading">Custom tools built around your floor</h2>
            <p>
              Alongside Pantry, we work with independent businesses to replace brittle spreadsheets
              and manual handoffs with calm, dependable software.
            </p>
          </div>
          {/* photo-slot: walk-in-shelves | 16:10 | sits right of the intro and replaces the stock count */}
          <StockCount />
        </div>

        <div className="work-columns">
          <article className="work-copy">
            <h3>Internal tools</h3>
            <p>
              Stockroom counts, receiving logs, shift scheduling and back-office dashboards shaped
              around how your staff already work, without forcing a bloated off-the-shelf system on
              them.
            </p>
          </article>

          <article className="work-copy">
            <h3>Workflow automation</h3>
            <p>
              Quiet connections between point-of-sale exports, supplier sheets, invoices and
              accounting, so routine admin runs in the background instead of eating your evenings.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

const counts = [
  { name: "Shipping boxes, medium", last: 52, now: 48 },
  { name: "Packing tape", last: 14, now: 12 },
  { name: "Thermal labels", last: 9, now: 6 },
] as const;

/** A small generic tool, to show the kind of thing custom work produces. */
function StockCount() {
  return (
    <div className="win ui count-sheet" role="group" aria-label="Example of a small stock count tool">
      <div className="pane-head">
        <div className="pane-title">Stock count</div>
        <div className="pane-sub">Back room, shelf B</div>
      </div>
      {counts.map((item) => (
        <div key={item.name} className="line">
          <div className="line-main">
            <div className="line-name">{item.name}</div>
            <div className="line-meta">Last count {item.last}</div>
          </div>
          <b>{item.now}</b>
        </div>
      ))}
      <div className="win-foot">
        <span>3 of 18 counted</span>
        <span className="ui-btn push">Save count</span>
      </div>
    </div>
  );
}
