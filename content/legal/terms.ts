import type { LegalSection } from "@/components/routes/LegalDocument";

export const termsLastUpdated = "November 30, 2026";

export const termsSections: readonly LegalSection[] = [
  {
    heading: "About these terms",
    blocks: [
      "These terms apply to your use of the YojiLabs website and to Drop Your Pantry (the \"Service\"), provided by YojiLabs (\"we\", \"us\"). By using the website or the Service, you agree to these terms. If you use the Service on behalf of a business, you agree to them for that business, and \"you\" means the business.",
      "If your business has signed an order form or other agreement with us, that agreement controls where it differs from these terms.",
      { todo: "Add the legal entity name and address" },
    ],
  },
  {
    heading: "Accounts",
    blocks: [
      "You need an account to use the Service. Give us accurate information, keep sign-in details secure, and tell us promptly about any unauthorized use. You are responsible for what happens under your account and for the people you invite to it.",
    ],
  },
  {
    heading: "Your data",
    blocks: [
      "You keep all rights to the sales, inventory, menu, supplier, and cost data you put into the Service (\"Customer Data\"). You give us permission to host, copy, process, and display Customer Data only as needed to provide, secure, and support the Service for you.",
      "You are responsible for having the right to share Customer Data with us, including data exported from your point-of-sale system or other providers.",
      "Our Privacy Policy explains how we handle personal information.",
    ],
  },
  {
    heading: "Forecasts and suggestions are estimates",
    blocks: [
      "The Service produces forecasts, par levels, suggested orders, and reports based on your data. These are estimates to help you decide, not guarantees. You decide what to order, from whom, and when, and you remain responsible for your purchasing, food safety, inventory, and business decisions.",
      "Results depend on the quality and completeness of the data you provide. Past accuracy, including the results of a backtest, does not guarantee future accuracy.",
    ],
  },
  {
    heading: "Pilots and free backtests",
    blocks: [
      "We may offer free backtests, pilots, or early-access features. These are provided as-is, may change or end at any time, and may have limited support. A backtest uses only the data you send for it, and we delete that data when you ask.",
    ],
  },
  {
    heading: "Acceptable use",
    blocks: [
      "Don’t misuse the website or the Service. For example, don’t:",
      {
        list: [
          "break the law or infringe anyone’s rights;",
          "try to access accounts or data that aren’t yours, or probe, scan, or test the Service’s security without our written permission;",
          "upload malware, or interfere with or overload the Service;",
          "copy, resell, or reverse engineer the Service, except where the law allows it;",
          "use the Service to build a competing product.",
        ],
      },
    ],
  },
  {
    heading: "Fees",
    blocks: [
      "Fees for the Service are set out in your order form or the plan you choose. Unless an order form says otherwise, fees are billed in advance, are non-refundable, and exclude taxes, which you are responsible for.",
      { todo: "Confirm pricing model, billing period, payment terms, and late-payment handling" },
    ],
  },
  {
    heading: "Our property and feedback",
    blocks: [
      "We own the website and the Service, including the software, models, and design, and everything we develop to improve them. These terms don’t give you any rights to them beyond using the Service as described here.",
      "If you send us ideas or feedback, we may use them without any obligation to you.",
    ],
  },
  {
    heading: "Third-party services",
    blocks: [
      "The Service may work with other products, such as your point-of-sale system, email, or suppliers' systems. Those products are governed by their own terms, and we aren’t responsible for them or for how they handle your data.",
    ],
  },
  {
    heading: "Confidentiality",
    blocks: [
      "Each of us will protect the other’s non-public business information that we receive in connection with the Service, use it only for purposes of these terms, and share it only with people who need it and are bound to protect it.",
    ],
  },
  {
    heading: "Ending the agreement",
    blocks: [
      "You can stop using the Service at any time. We may suspend or end your access if you materially breach these terms, if you don’t pay fees that are due, or if needed to protect the Service or other customers. Where reasonable, we’ll give you notice first.",
      "After your account ends, you can ask us for an export of your Customer Data for a limited period, after which we’ll delete it as described in our Privacy Policy.",
      { todo: "Set the post-termination export window (e.g. 30 days)" },
    ],
  },
  {
    heading: "Disclaimers",
    blocks: [
      "Except as expressly stated in a signed agreement, the website and the Service are provided \"as is\" and \"as available\". To the extent the law allows, we disclaim all warranties, including implied warranties of merchantability, fitness for a particular purpose, and non-infringement. We don’t promise the Service will be uninterrupted or error-free.",
    ],
  },
  {
    heading: "Limitation of liability",
    blocks: [
      "To the extent the law allows, neither of us is liable for indirect, incidental, special, consequential, or punitive damages, or for lost profits, revenue, inventory, or data. Our total liability arising out of these terms or the Service is limited to the fees you paid us for the Service in the 12 months before the claim arose, or $100 if you haven’t paid us anything.",
    ],
  },
  {
    heading: "Indemnity",
    blocks: [
      "You will defend and indemnify us against third-party claims arising from Customer Data you provide or your violation of these terms or the law.",
    ],
  },
  {
    heading: "Governing law",
    blocks: [
      "These terms are governed by the laws of the state named below, without regard to its conflict-of-laws rules, and disputes will be resolved in the state or federal courts located there.",
      { todo: "Choose the governing-law state and venue" },
    ],
  },
  {
    heading: "Changes to these terms",
    blocks: [
      "We may update these terms. We’ll post the new version here with a new \"last updated\" date and notify customers of material changes in advance by email or in the product. Continuing to use the Service after changes take effect means you accept them.",
    ],
  },
  {
    heading: "Contact us",
    blocks: ["Questions about these terms: email hello@yojilabs.com."],
  },
];
