import { siteConfig } from "@/lib/site-config";
import type { LandingSiteContent } from "@/types/site";

export const PRODUCT_NAME = "Drop Your Pantry";

const routeMap = {
  home: "/",
  contact: "/contact",
  work: "/work",
  pantry: "/pantry",
  pantryHowItWorks: "/pantry/how-it-works",
  pantryBacktest: "/pantry/backtest",
  privacy: "/privacy",
  terms: "/terms",
  startProject: "/start-a-project",
  startProjectBook: "/start-a-project/book",
  startProjectIntake: "/start-a-project/intake",
  pantryAnchor: "/#drop-your-pantry",
  customSoftwareAnchor: "/#custom-software",
  howWeWorkAnchor: "/#how-we-work",
} as const;

export const siteContent = {
  routeMap,
  navigation: {
    header: [
      { id: "pantry", label: PRODUCT_NAME, href: routeMap.pantry },
      { id: "work", label: "Work", href: routeMap.work },
      { id: "how-we-work", label: "How we work", href: routeMap.howWeWorkAnchor },
      { id: "contact", label: "Contact", href: routeMap.contact },
    ],
    primaryCta: {
      label: "Start a project",
      href: routeMap.contact,
    },
  },
  sharedLabels: {
    bookCall: "Book a call",
    sendProjectDetails: "Send project details",
    seeWork: "See our work",
    seePantry: `See ${PRODUCT_NAME}`,
  },
  home: {
    hero: {
      title: "Software for the work behind the counter.",
      body:
        `YojiLabs builds operations software for restaurants and other small businesses. Our own product, ${PRODUCT_NAME}, tells a kitchen what to order. We also build custom tools for teams whose work doesn’t fit off-the-shelf software.`,
      primaryCta: { label: `See ${PRODUCT_NAME}`, href: routeMap.pantry },
      secondaryCta: { label: "Talk about a custom build", href: routeMap.contact },
    },
    pantryFeature: {
      label: "Our product",
      title: "Order what you’ll actually sell.",
      body:
        `${PRODUCT_NAME} reads your sales history, forecasts each item for the days ahead, and drafts the supplier order to match. Built for independent restaurants running one to five locations.`,
      points: [
        {
          title: "Forecast per item",
          body: "Expected sales for every menu item, adjusted for weekday, season, and recent trend.",
        },
        {
          title: "Pars that move with the week",
          body: "Par levels follow the forecast instead of a number someone set last spring.",
        },
        {
          title: "Suggested orders, by supplier",
          body: "A draft purchase order for each supplier, ready to review, approve, and send.",
        },
      ],
      primaryCta: { label: `Explore ${PRODUCT_NAME}`, href: routeMap.pantry },
      secondaryCta: { label: "Get a free forecast backtest", href: routeMap.pantryBacktest },
    },
    customSoftware: {
      label: "Custom software",
      title: "We also build custom software.",
      intro:
        "The same team that builds our product takes on a small number of custom projects: internal tools, integrations, and the operational systems spreadsheets were never meant to be.",
      cards: [
        {
          id: "custom-software",
          title: "Web apps and internal tools",
          description: "Tools shaped around one team’s workflow, from client portals to back-office apps.",
          supportingTopics: ["Web apps", "Internal tools", "Client portals"],
        },
        {
          id: "automation-integrations",
          title: "Automation and integrations",
          description: "Connect the systems you already pay for and retire the copy-paste between them.",
          supportingTopics: ["Workflow automation", "CRM sync", "Lead routing"],
        },
        {
          id: "operations-systems",
          title: "Operations systems",
          description: "Scheduling, inventory, and bookings for teams that run on daily operations.",
          supportingTopics: ["Scheduling", "Inventory", "Bookings"],
        },
        {
          id: "data-intelligence",
          title: "Reporting and dashboards",
          description: "The numbers you check every week, in one place, without the export step.",
          supportingTopics: ["Dashboards", "Reporting", "Forecasting"],
        },
      ],
      cta: { label: "See our work", href: routeMap.work },
    },
    howWeWork: {
      label: "How we work",
      title: "Small team, short loops, software you own.",
      description:
        "We start with the workflow, not the feature list, and put something real in front of you early.",
      process: [
        {
          id: "discover",
          title: "Learn the workflow",
          description: "We sit with the people doing the work and find the step that costs the most time or money.",
        },
        {
          id: "prototype",
          title: "Prototype fast",
          description: "A working prototype within weeks, so you react to software instead of a document.",
        },
        {
          id: "build",
          title: "Build it properly",
          description: "Tested, documented, and deployed on infrastructure you can see and own.",
        },
        {
          id: "improve",
          title: "Keep improving",
          description: "We stay on after launch and tune the system as your business changes.",
        },
      ],
    },
    contact: {
      title: "Tell us what’s slowing your team down.",
      description:
        "Send a few lines about the problem. We’ll reply with whether we can help and what a first step would look like.",
      email: siteConfig.contactEmail,
      responseNote: "We typically reply within 1–2 business days.",
      formTitle: "Tell us what you’re working on",
      formDescription:
        "Use the form for early ideas, project context, or questions about Drop Your Pantry.",
      primaryCta: { label: "Start a project", href: routeMap.contact },
      secondaryCta: { label: "Book a call", href: routeMap.startProjectBook },
    },
  },
  startProject: {
    title: "Start your project here.",
    description:
      "Choose the path that fits: book time to talk it through, or send enough detail that the first call can start from something concrete.",
    primaryAction: {
      label: "Book a call",
      href: routeMap.startProjectBook,
    },
    secondaryAction: {
      label: "Send project details",
      href: routeMap.startProjectIntake,
    },
  },
  footer: {
    brandSummary:
      `Operations software for restaurants and small businesses. Makers of ${PRODUCT_NAME}.`,
    contactLabel: "Contact",
    email: siteConfig.contactEmail,
    linkGroups: [
      {
        title: PRODUCT_NAME,
        links: [
          { label: "Overview", href: routeMap.pantry },
          { label: "How it works", href: routeMap.pantryHowItWorks },
          { label: "Free forecast backtest", href: routeMap.pantryBacktest },
          { label: "Customer sign in", href: siteConfig.urls.externalApps.pantryApp, external: true },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "Work", href: routeMap.work },
          { label: "Custom software", href: routeMap.customSoftwareAnchor },
          { label: "How we work", href: routeMap.howWeWorkAnchor },
          { label: "Start a project", href: routeMap.contact },
        ],
      },
    ],
    legalLinks: [
      { label: "Privacy", href: routeMap.privacy },
      { label: "Terms", href: routeMap.terms },
    ],
  },
} satisfies LandingSiteContent;
