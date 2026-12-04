import { siteConfig } from "@/lib/site-config";

export const routes = {
  home: "/",
  pantry: "/pantry",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
  startProject: "/start-a-project",
  startProjectBook: "/start-a-project/book",
  startProjectIntake: "/start-a-project/intake",
  /** Intake with the Pantry backtest already chosen as the project type. */
  backtestRequest: "/start-a-project/intake?interest=pantry-backtest",
  workAnchor: "/#work",
  aboutAnchor: "/#about",
  contactAnchor: "/#contact",
} as const;

export const pantryAppUrl = siteConfig.urls.externalApps.pantryApp;

/**
 * The definition of Pantry. Quoted on the Pantry page, in its metadata and in
 * its structured data, so answer engines and people read the same two sentences.
 */
export const pantryDefinition =
  "Pantry is forecasting and ordering software for independent restaurants with one to five locations. It reads your POS sales, forecasts what each dish will sell, and drafts supplier orders for a manager to approve.";

export const BACKTEST_INTEREST = "pantry-backtest";

/** Project types offered on the intake form; `value` travels in ?interest=. */
export const intakeInterests = [
  { value: "", label: "Not sure yet" },
  { value: BACKTEST_INTEREST, label: "Pantry forecast backtest" },
  { value: "pantry", label: "Pantry for my restaurant" },
  { value: "internal-tools", label: "Internal tools" },
  { value: "automation", label: "Workflow automation" },
  { value: "call", label: "Just want to talk it through" },
  { value: "other", label: "Something else" },
] as const;

export const responseNote = "We read and answer every message ourselves, usually within two business days.";
