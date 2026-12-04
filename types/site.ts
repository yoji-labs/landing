export type AbsoluteUrl = `http://${string}` | `https://${string}`;

export type AssetPath = `/${string}`;

export type DeploymentStage = "local" | "preview" | "production";

export type MarketingRouteBase = "/" | `/${string}`;

export type MaybeAbsoluteUrl = AbsoluteUrl | null;

export type MockSubmissionState = "success" | "error";

export interface ExternalAppUrls {
  readonly pantryApp: AbsoluteUrl;
}

export interface IntegrationConfig {
  /** Cal.com link, e.g. "yojilabs/intro". Null → booking falls back to the request-times card. */
  readonly calLink: string | null;
  /** Cloudflare Turnstile site key. Null → widget hidden, server skips token verification. */
  readonly turnstileSiteKey: string | null;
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
