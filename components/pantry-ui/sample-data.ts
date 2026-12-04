/*
 * Sample data for the product compositions. Every screen shows the same
 * afternoon: Downtown, Thursday Dec 3, 3:42 PM, with the supplier cutoff at
 * 4:00. Roma tomatoes are the thread you can follow from forecast to par to
 * order to variance.
 */

export const appContext = { location: "Downtown", date: "Thu, Dec 3" } as const;

export type AppTab = "Dashboard" | "Forecast" | "Orders" | "Variance";

export const appTabs: readonly AppTab[] = ["Dashboard", "Forecast", "Orders", "Variance"];

export interface OrderLine {
  readonly name: string;
  readonly runway: string;
  readonly why: string;
  readonly quantity: number;
  readonly unitPrice: number;
  readonly isThread?: boolean;
}

export interface SupplierOrder {
  readonly id: "northside" | "valley";
  readonly name: string;
  readonly lines: readonly OrderLine[];
}

export const supplierOrders: readonly SupplierOrder[] = [
  {
    id: "northside",
    name: "Northside Foodservice",
    lines: [
      { name: "Chicken thighs", runway: "2.3 days left", why: "7.5 on hand, par 15", quantity: 10, unitPrice: 18.4 },
      { name: "Basil", runway: "2.1 days left", why: "6 on hand, par 12", quantity: 10, unitPrice: 2.5 },
      { name: "00 flour", runway: "6.5 days left", why: "42 on hand, par 50", quantity: 6, unitPrice: 44.1 },
    ],
  },
  {
    id: "valley",
    name: "Valley Produce Co.",
    lines: [
      { name: "Roma tomatoes", runway: "0.8 days left", why: "4.5 on hand, par 18", quantity: 14, unitPrice: 2.1, isThread: true },
      { name: "Romaine", runway: "1.1 days left", why: "9 on hand, par 24", quantity: 16, unitPrice: 2.75 },
      { name: "Arugula", runway: "1.6 days left", why: "3 on hand, par 12", quantity: 10, unitPrice: 14.5 },
    ],
  },
];

export function formatUsd(amount: number) {
  return `$${amount.toFixed(2)}`;
}

export function orderTotal(order: SupplierOrder) {
  return order.lines.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0);
}
