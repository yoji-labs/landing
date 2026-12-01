import { PRODUCT_NAME, siteContent } from "@/content/site-content";
import type { LinkDefinition } from "@/types/site";

const { routeMap } = siteContent;

export interface PantryScreenSlot {
  /** Drop a real screenshot at this path, then flip `ready` to true. */
  readonly src: `/pantry/screens/${string}.png`;
  readonly ready: boolean;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

/**
 * Real product screenshots (sample "Downtown Kitchen" data). Cropped to the main content area,
 * 1600px wide, palette-quantized. Set `ready: false` to fall back to the illustrative mock.
 */
export const pantryScreens = {
  dashboard: {
    src: "/pantry/screens/dashboard.png",
    ready: true,
    width: 1600,
    height: 1004,
    alt: `${PRODUCT_NAME} inventory watchlist showing on-hand quantity, par level, days of runway, and reorder status for each item`,
  },
  forecast: {
    src: "/pantry/screens/forecast.png",
    ready: true,
    width: 1600,
    height: 1092,
    alt: `${PRODUCT_NAME} chart of forecast against actual daily revenue, and forecast error falling over twelve weeks`,
  },
  order: {
    src: "/pantry/screens/suggested-order.png",
    ready: true,
    width: 1600,
    height: 1182,
    alt: `${PRODUCT_NAME} recommended order grouped by supplier, with adjustable quantities and an order total`,
  },
  variance: {
    src: "/pantry/screens/variance.png",
    ready: true,
    width: 1600,
    height: 879,
    alt: `${PRODUCT_NAME} variance alerts for waste spikes, cost changes, and over- and under-orders, with root causes`,
  },
} as const satisfies Record<string, PantryScreenSlot>;

export interface TicketLine {
  readonly item: string;
  readonly need: string;
  readonly onHand: string;
  readonly order: string;
}

export interface PantryMockInventoryRow {
  readonly item: string;
  readonly onHand: string;
  readonly par: string;
  readonly supplier: string;
  readonly status: "low" | "ok";
}

/** Sample data for the illustrative mockups. Supplier names are fictional on purpose. */
export const pantryMockData = {
  appName: PRODUCT_NAME,
  location: "Main St kitchen",
  sidebar: ["Overview", "Forecast", "Inventory", "Orders", "Variance", "Settings"],
  summary: [
    { label: "Below par", value: "6" },
    { label: "Orders to review", value: "3" },
    { label: "Next delivery", value: "Thu 7am" },
  ],
  inventory: [
    { item: "Short rib", onHand: "9 lb", par: "28 lb", supplier: "Prime Meats Co.", status: "low" },
    { item: "Romaine hearts", onHand: "1 cs", par: "4 cs", supplier: "Valley Produce", status: "low" },
    { item: "Heavy cream", onHand: "5 qt", par: "6 qt", supplier: "Valley Produce", status: "ok" },
    { item: "Arborio rice", onHand: "22 lb", par: "15 lb", supplier: "Harbor Dry Goods", status: "ok" },
  ] satisfies readonly PantryMockInventoryRow[],
  draftOrder: {
    supplier: "Valley Produce",
    lines: [
      { label: "Romaine hearts", value: "+3 cs" },
      { label: "Heavy cream", value: "+2 qt" },
      { label: "Lemons", value: "+1 cs" },
    ],
    total: "$186.40",
  },
  forecastWeek: [
    { label: "Mon", value: 31 },
    { label: "Tue", value: 28 },
    { label: "Wed", value: 34 },
    { label: "Thu", value: 41 },
    { label: "Fri", value: 63 },
    { label: "Sat", value: 71 },
    { label: "Sun", value: 48 },
  ],
  varianceWeeks: [
    { label: "W1", value: 6.8 },
    { label: "W2", value: 5.1 },
    { label: "W3", value: 4.4 },
    { label: "W4", value: 3.2 },
  ],
  parMeter: [
    { label: "Short rib", value: 32, valueLabel: "9 of 28 lb" },
    { label: "Romaine hearts", value: 25, valueLabel: "1 of 4 cs" },
    { label: "Heavy cream", value: 83, valueLabel: "5 of 6 qt" },
  ],
  ticket: {
    title: "Suggested order",
    supplier: "Valley Produce",
    delivery: "Deliver Thu 12/4",
    lines: [
      { item: "Romaine hearts", need: "4 cs", onHand: "1 cs", order: "3 cs" },
      { item: "Heavy cream", need: "7 qt", onHand: "5 qt", order: "2 qt" },
      { item: "Lemons", need: "1.5 cs", onHand: "0.5 cs", order: "1 cs" },
      { item: "Shallots", need: "6 lb", onHand: "6 lb", order: "-" },
      { item: "Flat parsley", need: "8 bu", onHand: "2 bu", order: "6 bu" },
    ] satisfies readonly TicketLine[],
    total: "$186.40",
  },
} as const;

export interface PantryStep {
  readonly id: "forecast" | "par" | "order" | "variance";
  readonly title: string;
  readonly summary: string;
  readonly body: string;
  readonly detail: readonly string[];
}

export interface PantryFaq {
  readonly question: string;
  readonly answer: string;
  /** Rendered as a visible owner-facing placeholder next to the answer. */
  readonly todo?: string;
  readonly link?: LinkDefinition;
}

export const pantryContent = {
  hero: {
    label: PRODUCT_NAME,
    title: "Order what you’ll actually sell.",
    body:
      `${PRODUCT_NAME} forecasts demand for every item on your menu, sets par levels from that forecast, and drafts the supplier order for you. Less product spoiling in the walk-in, fewer items 86'd on a Friday.`,
    audience: "For independent restaurants with one to five locations.",
    primaryCta: { label: "Get a free forecast backtest", href: routeMap.pantryBacktest },
    secondaryCta: { label: "See how it works", href: "/pantry#how-it-works" },
  },
  problem: {
    label: "The problem",
    title: "Ordering on gut feel costs you twice.",
    intro:
      "Order too much and it spoils. Order too little and you lose the sale. Most kitchens do both in the same week, because the order guide doesn’t know what’s coming.",
    items: [
      {
        title: "Over-ordering goes in the bin",
        body: "Produce and protein bought just in case spoils before it sells. That waste is cash you already spent.",
      },
      {
        title: "Under-ordering goes on the 86 board",
        body: "Run out of the short rib on a Friday and you lose the sale, and some of the guest’s trust.",
      },
      {
        title: "Sunday night goes to the order guide",
        body: "Counting, guessing, and building an order for every supplier eats the one quiet evening a GM gets.",
      },
      {
        title: "Food cost shows up a month late",
        body: "By the time the P&L lands, the price creep and the over-portioning have already happened.",
      },
    ],
  },
  steps: {
    label: "How it works",
    title: "From sales history to a sent order, in four steps.",
    items: [
      {
        id: "forecast",
        title: "Forecast",
        summary: "Every item, every day ahead.",
        body:
          "We read item-level sales from your POS and forecast what each menu item will sell, accounting for day of week, season, and recent trend.",
        detail: [
          "Uses your own sales history, not industry averages.",
          "US holidays are built into the model, so a long weekend doesn’t look like a trend.",
          "Forecast accuracy is tracked every week so you can see whether to trust it.",
        ],
      },
      {
        id: "par",
        title: "Par",
        summary: "Pars set from the forecast.",
        body:
          "Menu-item forecasts become ingredient needs, so par levels follow next week’s demand instead of a number someone set last spring.",
        detail: [
          "Pars move with the week: higher before a busy weekend, lower after.",
          "Safety stock keeps a cushion on the items you can’t afford to run out of.",
          "Override any par when you know something the forecast doesn’t.",
        ],
      },
      {
        id: "order",
        title: "Suggested order",
        summary: "A draft PO for each supplier.",
        body:
          "Stock on hand and delivery schedules are netted out. You review the draft, adjust anything, and send the purchase order to your supplier.",
        detail: [
          "Orders are grouped by supplier and rounded to the pack sizes you buy.",
          "Each approved order becomes a clean, printable PO you can email or hand to your rep.",
          "Nothing goes to a supplier until you approve it.",
        ],
      },
      {
        id: "variance",
        title: "Cost and variance",
        summary: "See where the money went.",
        body:
          "Compare what you should have used with what you actually used, and catch waste and over-portioning while you can still act.",
        detail: [
          "Weekly food cost by location, instead of waiting for the month-end P&L.",
          "Usage variance by item, so the conversation with the kitchen starts with a number.",
          "Reported per location, so you can see which kitchen is drifting.",
        ],
      },
    ] satisfies readonly PantryStep[],
  },
  outcomes: {
    label: "What we’re aiming for",
    title: "Pilot targets, measured on your own numbers.",
    disclaimer:
      "These are the targets we set with pilot restaurants, not results from existing customers. Every pilot is measured against that restaurant’s own baseline.",
    items: [
      {
        value: "20%",
        label: "less food purchased that ends up as waste",
        todo: "Owner: confirm or replace this target",
      },
      {
        value: "< 15 min",
        label: "to review and send the week’s orders",
        todo: "Owner: confirm or replace this target",
      },
      {
        value: "Weekly",
        label: "food cost and variance, instead of monthly",
        todo: null,
      },
    ],
    testimonialTodo:
      "Pilot customer quote goes here: name, role, restaurant, number of locations. Publish only with written approval.",
  },
  features: {
    label: "Features",
    title: "What’s in the product.",
    items: [
      {
        title: "Item-level demand forecasts",
        body: "A forecast for every menu item for the days ahead, rebuilt as new sales come in.",
      },
      {
        title: "Dynamic par levels",
        body: "Ingredient pars that follow the forecast, with per-item safety stock and manual overrides.",
      },
      {
        title: "Suggested purchase orders",
        body: "Draft orders per supplier, netted against stock on hand and rounded to pack size.",
      },
      {
        title: "Purchase orders for any supplier",
        body: "Approve a draft and get a clean PO to email or print. No supplier portal required.",
      },
      {
        title: "Counts and stock on hand",
        body: "Record counts, deliveries, and adjustments so on-hand quantities stay honest.",
      },
      {
        title: "Food cost and variance",
        body: "Theoretical against actual usage, by item and by week.",
      },
      {
        title: "Review queue",
        body: "Anything the system isn’t sure about, like an unmatched item in an import, waits for a person to check.",
      },
      {
        title: "Multiple locations",
        body: "Each location keeps its own pars, suppliers, and forecasts under one account.",
      },
    ],
  },
  integrations: {
    label: "Integrations",
    title: "Works with the tools you already have.",
    groups: [
      {
        title: "Point of sale",
        rows: [
          { name: "CSV sales export", status: "available", note: "Works with most POS systems that export item-level sales." },
          { name: "Square", status: "in-progress", note: "Direct connection in development." },
        ],
      },
      {
        title: "Suppliers",
        rows: [
          { name: "Purchase orders by email", status: "available", note: "A printable PO for any supplier that takes orders by email." },
          {
            name: "Distributor portals",
            status: "not-supported",
            note: "No direct ordering integration with broadline distributors today. Use the suggested quantities in their portal as you do now.",
          },
        ],
      },
    ],
  },
  pilot: {
    label: "Pilot offer",
    title: "Free forecast backtest on your own POS history.",
    body:
      `Send us an item-level sales export. We’ll run ${PRODUCT_NAME}’s forecast against weeks you’ve already lived through and show you, item by item, where it would have ordered differently.`,
    steps: [
      {
        title: "Send your sales export",
        body: "A CSV of item-level sales from your POS. Ideally a year of history; a few months works.",
        todo: "Owner: confirm minimum history needed",
      },
      {
        title: "We run the backtest",
        body: "The forecast predicts each past week using only the data available before it.",
        todo: "Owner: confirm turnaround time",
      },
      {
        title: "Walk through the results",
        body: "A short call covering forecast accuracy by item and where your orders ran heavy or light.",
        todo: null,
      },
    ],
    fineprint:
      "No cost and no contract. Your data is used only to run the backtest and is deleted on request.",
    primaryCta: { label: "Request your free backtest", href: routeMap.pantryBacktest },
  },
  faq: {
    label: "Questions",
    title: "Frequently asked.",
    items: [
      {
        question: "What does it cost?",
        answer: "Pricing is per location. During the pilot we set it together once the backtest shows what the forecast is worth to your kitchen.",
        todo: "Owner: publish pricing or a starting price",
      },
      {
        question: "Which POS systems do you work with?",
        answer: "Any POS that can export item-level sales to CSV, which covers most of them. A direct Square connection is in development.",
      },
      {
        question: "Do I have to change how I order from suppliers?",
        answer: "No. Email the approved purchase order to your supplier, or keep using your distributor’s portal with the suggested quantities.",
      },
      {
        question: "How accurate is the forecast?",
        answer: "It depends on your menu and how much history you have. That’s why we start with a backtest on your own data instead of quoting a number.",
      },
      {
        question: "How long does setup take?",
        answer: "Setup means importing sales history, adding suppliers, and mapping menu items to ingredients. We do most of it with you on a call.",
        todo: "Owner: add a typical setup time",
      },
      {
        question: "What happens to my data?",
        answer: "Your sales and inventory data is used to run your forecasts and is never sold. Ask and we’ll delete it.",
        link: { label: "Read the privacy policy", href: routeMap.privacy },
      },
    ] satisfies readonly PantryFaq[],
  },
  finalCta: {
    title: "See what the forecast would have ordered last month.",
    body: "Start with the free backtest. If the numbers don’t convince you, you’ve lost nothing but a CSV export.",
    primaryCta: { label: "Get a free forecast backtest", href: routeMap.pantryBacktest },
    secondaryCta: { label: "Book a call", href: routeMap.startProjectBook },
  },
} as const;
