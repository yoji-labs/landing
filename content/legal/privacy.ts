import type { LegalSection } from "@/components/routes/LegalDocument";

export const privacyLastUpdated = "November 30, 2026";

export const privacySections: readonly LegalSection[] = [
  {
    heading: "Who we are",
    blocks: [
      "YojiLabs builds and operates this website (yojilabs.com) and Drop Your Pantry, a demand forecasting and ordering service for restaurants. In this policy, \"we\" and \"us\" mean YojiLabs.",
      { todo: "Add the legal entity name, state of formation, and mailing address" },
    ],
  },
  {
    heading: "What this policy covers",
    blocks: [
      "This policy explains what information we collect when you visit our website, contact us, request a forecast backtest, or use Drop Your Pantry, and what we do with it.",
      "If your business has a signed agreement with us for Drop Your Pantry, that agreement also governs how we handle your business’s data. Where the two differ, the agreement controls.",
    ],
  },
  {
    heading: "Information we collect",
    blocks: [
      "When you contact us or request a backtest, we collect what you type into the form: your name, email address, business name, and your message. If you book a call, our scheduling provider collects your name, email, and the time you choose.",
      "When you visit the website, our hosting provider automatically records standard technical information such as your IP address, browser type, the pages you request, and the time of the request. Our forms use a bot-protection check that evaluates signals from your browser to tell people from automated spam.",
      "When your business uses Drop Your Pantry, we collect:",
      {
        list: [
          "Account information: the name, email address, and role of each person your business invites.",
          "Business data you provide or connect: point-of-sale sales history, menu items and recipes, inventory counts and adjustments, supplier details, purchase orders, and costs (\"Customer Data\").",
          "Usage and diagnostic information: how the service is used, and error reports that help us find and fix problems.",
        ],
      },
      "We don’t use advertising cookies or sell access to your information to advertisers.",
    ],
  },
  {
    heading: "How we use information",
    blocks: [
      {
        list: [
          "To reply to your messages and backtest requests, and to schedule calls.",
          "To provide Drop Your Pantry: producing forecasts, par levels, suggested orders, and reports for your business.",
          "To run a forecast backtest you’ve asked for and walk you through the results.",
          "To keep the website and service secure, prevent spam and abuse, and fix problems.",
          "To communicate with you about the service, including changes to it or to these policies.",
          "To meet legal obligations.",
        ],
      },
      { todo: "Decide whether de-identified, aggregated Customer Data may be used to improve forecasting models across customers, and state it here either way" },
    ],
  },
  {
    heading: "How we share information",
    blocks: [
      "We do not sell personal information or Customer Data. We share information only in these cases:",
      {
        list: [
          "With service providers who help us run the website and service (for example hosting, databases, sign-in, email delivery, bot protection, scheduling, and error monitoring). They may use the information only to provide their services to us.",
          "When required by law, or to protect the rights, safety, or property of our customers, our users, or us.",
          "As part of a merger, acquisition, or sale of assets, in which case this policy continues to apply to the information transferred.",
          "With your permission or at your direction.",
        ],
      },
      { todo: "Confirm the current list of service providers (e.g. Vercel, Railway, Clerk, Resend, Cloudflare, Cal.com, Sentry) and decide whether to publish it here or on a separate page" },
    ],
  },
  {
    heading: "Customer Data in Drop Your Pantry",
    blocks: [
      "Your business owns its Customer Data. We process it to provide the service to your business and on its instructions. If you have questions about data your employer has put into Drop Your Pantry, you can contact your employer or us.",
    ],
  },
  {
    heading: "How long we keep information",
    blocks: [
      "We keep contact form and backtest request messages for as long as we need them to respond and keep reasonable business records. Sales exports sent for a backtest are used only for that backtest and are deleted when you ask us to.",
      "We keep Customer Data for as long as your business has an active account, and delete it within a reasonable period after the account ends, unless the law requires us to keep it longer.",
      { todo: "Set concrete retention periods for form messages, backtest exports, and Customer Data after account closure" },
    ],
  },
  {
    heading: "Security",
    blocks: [
      "We use reasonable technical and organizational measures to protect information, including encryption in transit, access controls, and separating each business’s data from others. No system is perfectly secure, and we can’t guarantee absolute security.",
    ],
  },
  {
    heading: "Your choices and rights",
    blocks: [
      "You can ask us to access, correct, or delete personal information we hold about you by emailing hello@yojilabs.com. Depending on where you live, you may have additional rights under state privacy laws, such as the right to know what we collect and to opt out of certain uses. We will not treat you differently for exercising your rights.",
      "We will respond within the time required by applicable law. We may need to confirm your identity before acting on a request.",
    ],
  },
  {
    heading: "Children",
    blocks: [
      "Our website and service are for businesses and are not directed to children under 16. We don’t knowingly collect personal information from children.",
    ],
  },
  {
    heading: "Where information is stored",
    blocks: [
      "We and our service providers store and process information in the United States. If you contact us from outside the US, your information will be transferred to and processed in the US.",
    ],
  },
  {
    heading: "Changes to this policy",
    blocks: [
      "We may update this policy as our website and service change. We’ll post the new version here with a new \"last updated\" date, and notify Drop Your Pantry customers of material changes by email or in the product.",
    ],
  },
  {
    heading: "Contact us",
    blocks: ["Questions about this policy or your information: email hello@yojilabs.com."],
  },
];
