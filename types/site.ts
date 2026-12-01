export type AbsoluteUrl = `http://${string}` | `https://${string}`;

export type AssetPath = `/${string}`;

export type DeploymentStage = "local" | "preview" | "production";

export type MarketingRouteBase = "/" | `/${string}`;

export type MaybeAbsoluteUrl = AbsoluteUrl | null;

export type InternalRoute =
  | "/"
  | "/contact"
  | "/work"
  | "/pantry"
  | "/pantry/how-it-works"
  | "/pantry/backtest"
  | "/privacy"
  | "/terms"
  | "/start-a-project"
  | "/start-a-project/book"
  | "/start-a-project/intake"
  | `/start-a-project/intake?interest=${string}`;

export type AnchorRoute =
  | "/#drop-your-pantry"
  | "/#custom-software"
  | "/#how-we-work"
  | "/pantry#how-it-works"
  | "/pantry#faq";

export type InternalHref = InternalRoute | AnchorRoute;

export type SiteHref = InternalHref | AbsoluteUrl;

export interface ChartPoint {
  readonly label: string;
  readonly value: number;
}

export type MockSubmissionState = "success" | "error";

export interface ExternalAppUrls {
  readonly pantryApp: AbsoluteUrl;
  readonly kitchenInventoryDemo: AbsoluteUrl;
  readonly bookingsWebsiteDemo: MaybeAbsoluteUrl;
  readonly operationsDashboardDemo: MaybeAbsoluteUrl;
}

export interface IntegrationConfig {
  /** Cal.com link, e.g. "yojilabs/intro". Null → booking falls back to the request-times card. */
  readonly calLink: string | null;
  /** Cloudflare Turnstile site key. Null → widget hidden, server skips token verification. */
  readonly turnstileSiteKey: string | null;
  /** Embed URL of the recorded Pantry walkthrough (Arcade / Supademo). Null → in-page preview. */
  readonly pantryTourUrl: MaybeAbsoluteUrl;
}

export interface ContactEndpointUrls {
  readonly generalContact: MaybeAbsoluteUrl;
  readonly projectIntake: MaybeAbsoluteUrl;
  readonly bookingRequest: MaybeAbsoluteUrl;
}

export interface SiteUrlConfig {
  readonly siteUrl: AbsoluteUrl;
  readonly canonicalUrl: AbsoluteUrl;
  readonly ogImageUrl: AbsoluteUrl;
  readonly marketingRouteBase: MarketingRouteBase;
  readonly externalApps: ExternalAppUrls;
  readonly contactEndpoints: ContactEndpointUrls;
  readonly integrations: IntegrationConfig;
}

export interface BrandAssetPaths {
  readonly logo: AssetPath;
  readonly symbol: AssetPath;
  readonly ogImage: AssetPath;
}

export interface SiteConfig {
  readonly name: string;
  readonly tagline: string;
  readonly socialProfiles: readonly AbsoluteUrl[];
  readonly titleTemplate: `%s | ${string}`;
  readonly description: string;
  readonly contactEmail: string;
  readonly deploymentStage: DeploymentStage;
  readonly allowIndexing: boolean;
  readonly brand: BrandAssetPaths;
  readonly urls: SiteUrlConfig;
}

export interface LinkDefinition {
  readonly label: string;
  readonly href: SiteHref;
  readonly external?: boolean;
}

export interface HeaderNavItem extends LinkDefinition {
  readonly id: "pantry" | "work" | "how-we-work" | "contact";
}

export interface ServiceCardContent {
  readonly id: "custom-software" | "automation-integrations" | "operations-systems" | "data-intelligence";
  readonly title: string;
  readonly description: string;
  readonly supportingTopics: readonly string[];
}

export interface ProcessStepContent {
  readonly id: "discover" | "prototype" | "build" | "improve";
  readonly title: string;
  readonly description: string;
}

export interface FooterLinkGroup {
  readonly title: string;
  readonly links: readonly LinkDefinition[];
}

export interface FooterContent {
  readonly brandSummary: string;
  readonly contactLabel: string;
  readonly email: string;
  readonly linkGroups: readonly FooterLinkGroup[];
  readonly legalLinks: readonly LinkDefinition[];
}

export interface StartProjectRouteContent {
  readonly title: string;
  readonly description: string;
  readonly primaryAction: LinkDefinition;
  readonly secondaryAction: LinkDefinition;
}

export interface SharedRouteLabels {
  readonly bookCall: string;
  readonly sendProjectDetails: string;
  readonly seeWork: string;
  readonly seePantry: string;
}

export interface HomeContent {
  readonly hero: {
    readonly title: string;
    readonly body: string;
    readonly primaryCta: LinkDefinition;
    readonly secondaryCta: LinkDefinition;
  };
  readonly pantryFeature: {
    readonly label: string;
    readonly title: string;
    readonly body: string;
    readonly points: readonly { readonly title: string; readonly body: string }[];
    readonly primaryCta: LinkDefinition;
    readonly secondaryCta: LinkDefinition;
  };
  readonly customSoftware: {
    readonly label: string;
    readonly title: string;
    readonly intro: string;
    readonly cards: readonly ServiceCardContent[];
    readonly cta: LinkDefinition;
  };
  readonly howWeWork: {
    readonly label: string;
    readonly title: string;
    readonly description: string;
    readonly process: readonly ProcessStepContent[];
  };
  readonly contact: {
    readonly title: string;
    readonly description: string;
    readonly email: string;
    readonly responseNote: string;
    readonly formTitle: string;
    readonly formDescription: string;
    readonly primaryCta: LinkDefinition;
    readonly secondaryCta: LinkDefinition;
  };
}

export interface LandingSiteContent {
  readonly routeMap: {
    readonly home: InternalRoute;
    readonly contact: InternalRoute;
    readonly work: InternalRoute;
    readonly pantry: InternalRoute;
    readonly pantryHowItWorks: InternalRoute;
    readonly pantryBacktest: InternalRoute;
    readonly privacy: InternalRoute;
    readonly terms: InternalRoute;
    readonly startProject: InternalRoute;
    readonly startProjectBook: InternalRoute;
    readonly startProjectIntake: InternalRoute;
    readonly pantryAnchor: AnchorRoute;
    readonly customSoftwareAnchor: AnchorRoute;
    readonly howWeWorkAnchor: AnchorRoute;
  };
  readonly navigation: {
    readonly header: readonly HeaderNavItem[];
    readonly primaryCta: LinkDefinition;
  };
  readonly sharedLabels: SharedRouteLabels;
  readonly home: HomeContent;
  readonly startProject: StartProjectRouteContent;
  readonly footer: FooterContent;
}

export interface GeneralContactFormInput {
  readonly name: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
}

export interface ProjectIntakeFormInput {
  readonly name: string;
  readonly email: string;
  readonly business: string;
  readonly projectNeeds: string;
}

export interface MockBookingSlot {
  readonly id: string;
  readonly label: string;
  readonly startsAt: string;
  readonly endsAt: string;
}

export interface MockBookingDay {
  readonly id: string;
  readonly label: string;
  readonly dateLabel: string;
  readonly slots: readonly MockBookingSlot[];
}

export interface BookingSubmissionInput {
  readonly slotId: string;
  readonly name: string;
  readonly email: string;
  readonly business: string;
}

export interface MockRequestOptions {
  readonly delayMs?: number;
  readonly simulate?: MockSubmissionState;
}

export interface MockSubmissionResult<TPayload = undefined> {
  readonly state: MockSubmissionState;
  readonly submissionId: string | null;
  readonly message: string;
  readonly payload: TPayload;
}
