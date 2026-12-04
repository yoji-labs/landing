# YojiLabs Landing Page

This repository is the working codebase for the new YojiLabs public-facing landing page.

## Current Phase

The project is currently in spec/planning mode.

Primary planning document:

- `docs/superpowers/specs/2026-08-20-yojilabs-landing-page-design.md`

## Process Source of Truth

For planning discipline, build conventions, and frontend quality expectations, use the teammate harness as the process/source-of-truth reference:

- `wuTims/yojilabs-harness`

This repo does **not** provide the final visual design system for the landing page. The visual direction comes from the local YojiLabs brand and mockup assets.

Current design (approved Fable round-5 mock):

- `/` is the studio home and `/pantry` is the Pantry by YojiLabs product page
- palette, radii and shadow are CSS variables in `app/globals.css`, mapped into the shadcn/ui theme; components in `components/ui/` are shadcn primitives restyled to those tokens
- type is Instrument Sans for headings and Inter for text, both through `next/font`
- the product is shown with built app windows from `components/pantry-ui/`, not photos; `photo-slot` comments in the page sections mark where shoot photos go later
- scroll motion uses the `motion` package through `components/motion/Reveal.tsx`: each piece plays once, and everything renders static under `prefers-reduced-motion` or without scripts
- the header is the same warm oat on every page
- the brand lockup (`components/brand/BrandLockup.tsx`) is the symbol with the "YOJI LABS" wordmark in Satoshi; Satoshi is loaded for the wordmark only
- the brand entrance (`components/brand/YojiLabsLoaderOverlay.tsx`) plays once on the first page load of a browser session, for about a second, and is gone by 1.4s at most; it is hidden by default and shown only by an inline script, so it never appears without scripts, with reduced motion, or on client-side navigation

Tests reuse a dev server that is already running when `PLAYWRIGHT_BASE_URL` is set, for example `PLAYWRIGHT_BASE_URL=http://localhost:3107 npm test`.

## Local Development Intent

The landing page is intended to be developed localhost-first until the experience is complete enough to attach to the real root-domain site.

The first build should be fully runnable locally with mocked behavior for:

- booking flow
- project intake submissions
- general contact submissions
- success states

## Config and Environment Notes

External URLs should be environment-driven from day one. Plan for configuration of:

- primary CTA destinations
- the Pantry app URL
- contact endpoints
- canonical site URL
- Open Graph image URL
- any future external/legal/service URLs

Current environment seam in the app:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_CANONICAL_URL`
- `NEXT_PUBLIC_OG_IMAGE_URL`
- `NEXT_PUBLIC_DEPLOYMENT_STAGE`
- `NEXT_PUBLIC_MARKETING_ROUTE_BASE`
- `NEXT_PUBLIC_PANTRY_APP_URL`
- `NEXT_PUBLIC_CONTACT_ENDPOINT`
- `NEXT_PUBLIC_PROJECT_INTAKE_ENDPOINT`
- `NEXT_PUBLIC_BOOKING_ENDPOINT`

Content that should stay easy to update without rewriting component structure:

- CTA labels
- contact info
- section headings and copy
- footer content
- sample data shown in the app windows (`components/pantry-ui/sample-data.ts`)

Current internal route map:

- `/`
- `/pantry`
- `/contact`
- `/privacy`
- `/terms`
- `/start-a-project`
- `/start-a-project/book`
- `/start-a-project/intake`
- `/#work`, `/#about`, `/#contact`
- `/demos` and `/demos/*` redirect to `/pantry`

Mocked localhost seams already in place:

- general contact submission adapter: `lib/mocks/mock-submissions.ts`
- project intake submission adapter: `lib/mocks/mock-submissions.ts`
- booking adapter + availability dataset: `lib/mocks/mock-booking.ts`
- mock delay helper: `lib/mocks/mock-delay.ts`

Pantry app link seam:

- `NEXT_PUBLIC_PANTRY_APP_URL` sets where "Open the app" goes; it defaults to `https://pantry.yojilabs.com`

## Future Backend Notes

The first backend attachment point should be a simple internal YojiLabs-owned store for:

- project intake submissions
- general contact submissions

Future enhancement to plan for later:

- admin/dashboard management of leads and contact messages

Do not treat the admin/dashboard path as a v1 blocker for the landing page build.

## Asset Notes

For v1, the build may use a self-generated SVG version of the YojiLabs logo/symbol.

Later production polish should still consider:

- favicon set
- social share / OG image
- any official vector replacements if desired
