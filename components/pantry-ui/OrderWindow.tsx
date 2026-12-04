import { cn } from "@/lib/utils";
import { ThreadRow } from "@/components/motion/Reveal";
import { AppWindow, WinHead } from "@/components/pantry-ui/AppWindow";
import {
  appContext,
  formatUsd,
  orderTotal,
  supplierOrders,
  type OrderLine,
  type SupplierOrder,
} from "@/components/pantry-ui/sample-data";

interface OrderWindowProps {
  selected: SupplierOrder["id"];
  className?: string;
}

/** The Create order screen: today's supplier orders, with one open for review. */
export function OrderWindow({ selected, className }: OrderWindowProps) {
  const open = supplierOrders.find((order) => order.id === selected) ?? supplierOrders[0];
  const itemCount = supplierOrders.reduce((count, order) => count + order.lines.length, 0);
  const grandTotal = supplierOrders.reduce((sum, order) => sum + orderTotal(order), 0);

  return (
    <AppWindow
      label="Pantry order screen with two drafted supplier orders"
      current="Orders"
      className={className}
    >
      <div className="win-body">
        <WinHead
          title="Create order"
          sub="Review the recommended order, adjust, then place."
          aside="Cancel"
        />
        <div className="order-panes">
          <div className="order-suppliers">
            <div className="pane-meta">
              <b>{appContext.date}</b>
              <span>{supplierOrders.length} orders</span>
            </div>
            {supplierOrders.map((order) => (
              <div key={order.id} className={cn("supplier", order.id === open.id && "is-selected")}>
                <b>{order.name}</b>
                <span>
                  {order.lines.length} items, {formatUsd(orderTotal(order))}
                </span>
              </div>
            ))}
          </div>
          <div className="order-items">
            <div className="pane-head">
              <div className="pane-title">{open.name}</div>
              <div className="pane-sub">Delivers Fri, Dec 4. Order by 4:00 PM today.</div>
            </div>
            {open.lines.map((line) =>
              line.isThread ? (
                <ThreadRow key={line.name} className="line is-thread">
                  <OrderLineCells line={line} />
                </ThreadRow>
              ) : (
                <div key={line.name} className="line">
                  <OrderLineCells line={line} />
                </div>
              ),
            )}
          </div>
        </div>
      </div>
      <div className="win-foot">
        <span className="foot-note push">
          {itemCount} items across {supplierOrders.length} orders
        </span>
        <span className="foot-total">{formatUsd(grandTotal)}</span>
        <span className="ui-btn">Place orders</span>
      </div>
    </AppWindow>
  );
}

function OrderLineCells({ line }: { line: OrderLine }) {
  return (
    <>
      <div className="line-main">
        <div className="line-name">{line.name}</div>
        <div className="line-meta">{line.runway}</div>
      </div>
      <span className="line-why">{line.why}</span>
      <span className="stepper" role="img" aria-label={`Quantity ${line.quantity}`}>
        <i aria-hidden="true">&minus;</i>
        <b>{line.quantity}</b>
        <i aria-hidden="true">+</i>
      </span>
      <span className="line-price">{formatUsd(line.quantity * line.unitPrice)}</span>
    </>
  );
}
