"use client";

import { useState } from "react";
import { RevealItem } from "@/components/motion/Reveal";
import { AppName, AppWhere } from "@/components/pantry-ui/AppWindow";
import { formatUsd, orderTotal, supplierOrders } from "@/components/pantry-ui/sample-data";

const [order, nextOrder] = supplierOrders;
const MIN_QUANTITY = 1;
const MAX_QUANTITY = 40;

/**
 * Pantry on a phone, with the supplier order waiting for approval. The
 * steppers and the approve button work, so a visitor can try the one decision
 * the product leaves to a manager.
 */
export function PhoneOrder() {
  const [quantities, setQuantities] = useState(() => order.lines.map((line) => line.quantity));
  const [approved, setApproved] = useState(false);

  const total = order.lines.reduce(
    (sum, line, index) => sum + line.unitPrice * quantities[index],
    0,
  );

  function step(index: number, change: number) {
    setQuantities((current) =>
      current.map((quantity, position) => {
        const next = quantity + change;

        return position === index && next >= MIN_QUANTITY && next <= MAX_QUANTITY ? next : quantity;
      }),
    );
  }

  return (
    <RevealItem
      className="phone ui"
      role="group"
      aria-label="Pantry on a phone, showing a supplier order waiting for approval"
      delay={0.3}
    >
      <div className="phone-screen">
        <div className="phone-status" aria-hidden="true">
          <span>3:42</span>
          <i className="phone-island" />
          <i className="phone-batt" />
        </div>
        <div className="phone-appbar">
          <AppName />
          <AppWhere />
        </div>
        <div className="phone-head">
          <div className="phone-title">{order.name}</div>
          <div className="phone-sub">Delivers Fri, Dec 4. Order by 4:00 PM.</div>
        </div>
        {order.lines.map((line, index) => (
          <div key={line.name} className="pline">
            <div>
              <div className="line-name">{line.name}</div>
              <div className="line-meta">{line.runway}</div>
            </div>
            <div className="stepper">
              <button
                type="button"
                aria-label={`One less ${line.name.toLowerCase()}`}
                onClick={() => step(index, -1)}
              >
                &minus;
              </button>
              <b aria-live="polite">{quantities[index]}</b>
              <button
                type="button"
                aria-label={`One more ${line.name.toLowerCase()}`}
                onClick={() => step(index, 1)}
              >
                +
              </button>
            </div>
          </div>
        ))}
        <div className="phone-next">
          <div>
            <b>{nextOrder.name}</b>
            <div className="line-meta">Next order, {nextOrder.lines.length} items</div>
          </div>
          <span>{formatUsd(orderTotal(nextOrder))}</span>
        </div>
        <div className="phone-foot">
          <div className="phone-total">
            <span>Order total</span>
            <strong aria-live="polite">{formatUsd(total)}</strong>
          </div>
          <button
            type="button"
            className="phone-approve"
            data-approved={approved}
            aria-pressed={approved}
            onClick={() => setApproved((current) => !current)}
          >
            {approved ? "Order approved" : "Approve order"}
          </button>
        </div>
        <div className="phone-tabs" aria-hidden="true">
          <span>Today</span>
          <span>Forecast</span>
          <span className="is-current">Orders</span>
          <span>Counts</span>
        </div>
        <i className="phone-home" />
      </div>
    </RevealItem>
  );
}
