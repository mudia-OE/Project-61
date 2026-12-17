# Project 61 Studio launch handoff

## Audit and current baseline

- Stack: static HTML, CSS and vanilla JavaScript, plus two Vercel Node.js inquiry functions. The service catalogue and portfolio modal were previously populated by JavaScript. The new build emits crawlable service guides and a case study as HTML.
- Current Vercel project: `project-61` in `mudia-oe`. The verified existing production alias is `https://project-61-mudia-oe.vercel.app/`; the branch preview host is `https://project-61-git-redesign-four-worlds-mudia-oe.vercel.app/`. Neither has been confirmed as the intended long term canonical domain.
- Source routes before this work: `/`, `/services`, `/billing`, `/terms`, `/refund-policy`, `/privacy`, plus home rewrites for `/start`, `/work`, and `/work/:slug`.
- Mobile resource baseline from the existing source: HTML 24,364 B, stylesheet about 43.8 KB, four local JavaScript files about 43 KB total, automotive poster 137,506 B, automotive video 6,839,010 B. The video loads only inside the opened portfolio item. A mobile browser render showed the home text and portfolio card labels, but no canonical or robots metadata. The services catalogue text was injected after JavaScript ran. These are transfer-size indicators, **not** Lighthouse or Core Web Vitals measurements. Record a throttled Lighthouse mobile run before launch and compare after launch; LCP, CLS and INP were not available in this environment.

## What the build does

`npm run build` requires `SITE_URL=https://confirmed-production-domain` for production. It rejects missing or non-HTTPS production origins. `VERCEL_ENV=preview` (or `BUILD_MODE=preview` locally) builds without a canonical host, adds `noindex,nofollow` to every HTML file, blocks crawlers in `robots.txt`, and emits an empty sitemap. The Vercel `outputDirectory` is `dist`; `api/` remains the source for serverless functions. **Do not deploy until the domain and the function routing have been checked in a Vercel preview.**

Production builds emit self-referencing canonicals, distinct titles/descriptions, Open Graph and X cards, Organization JSON-LD on core pages, `robots.txt`, and an eleven-URL sitemap. `og.svg` and `favicon.svg` are existing branded assets. `sameAs` is intentionally absent because Project 61 official social profiles were not confirmed. LocalBusiness markup is intentionally absent: a service area, customer-facing address, and listing eligibility are unverified. Do not publish a private address or create a Google Business Profile based only on a BC jurisdiction.

Indexable routes: `/`, `/services`, `/services/web-design`, `/services/software-automation`, `/services/data-analytics`, `/services/creative-services`, `/work/anticipate`, `/billing`, `/terms`, `/refund-policy`, `/privacy`. The `/start` and `/work` home aliases have `X-Robots-Tag: noindex, follow`. Other `/work/:slug` portfolio modal URLs retain the homepage canonical. No thank-you page exists. The Anticipate page contains only supported portfolio details and no claimed business result. Concept projects are labelled as fictional demos.

## Launch blockers

1. Confirm the single public HTTPS production domain. Set `SITE_URL` for Production only and select one canonical host. Set permanent redirects for any other production domains or aliases once the final host is known; do not redirect branch previews to production. Check `www` and apex behavior if both are assigned.
2. Build and inspect a Vercel **preview** before production. Confirm `/api/config` and `/api/inquiries` are still routed to Vercel Functions with the `dist` output. The static local server cannot prove this. Use a test Resend recipient and test Turnstile configuration; do not send a live client inquiry.
3. Confirm production sender domain, Resend key, destination inbox and Turnstile hostnames. The fallback email and copy controls remain available, but web submission should be tested end to end with a test destination before launch.
4. Verify a raster share card on the target social platforms. The existing branded SVG has valid 1200×630 dimensions, but some social scrapers do not render SVG cards reliably. A PNG or JPEG derivative should be made and previewed before the launch share campaign.
5. Run a throttled Lighthouse mobile baseline and post-change comparison on the actual Vercel preview, then inspect LCP, CLS and INP. This workspace cannot provide trustworthy network throttling or field data.

## Launch day, after approval

1. Confirm `SITE_URL` and domain redirects, build the production deployment, then check all eleven sitemap URLs return canonical HTTP 200 pages. Check alternate production hosts return permanent redirects and `/robots.txt` references the canonical sitemap.
2. Inspect the home page and four service pages on desktop and phone; follow every quote CTA into the preselected inquiry world. Send one inquiry only to the test inbox, confirm delivery and no card charge, then restore the production recipient.
3. Verify the domain in Google Search Console, submit `/sitemap.xml`, and use URL Inspection on `/`, `/services/web-design`, `/services/software-automation`, `/services/data-analytics`, and `/services/creative-services`.
4. Preview the home and service share cards in the actual social platforms. Add UTM-tagged canonical service or case-study links to confirmed studio profiles, e.g. `?utm_source=instagram&utm_medium=social&utm_campaign=launch`; keep canonical tags free of UTMs.
5. Do not create a Google Business Profile until the operating model and eligibility are verified. An online-only studio with no eligible in-person customer contact should not claim a public office.

## Organic distribution tied to real work

1. Publish a short Anticipate breakdown linking to `/work/anticipate` and `/services/web-design`, showing the editorial site and interactive comparisons without claiming traffic or sales results.
2. Share a short walkthrough of the original 61 / FLOW demo, clearly labelled a demo, linking to `/services/software-automation`.
3. Share a before/after explanation of the studio's own responsive web design choices, linking to `/services/web-design`. Use approved Project 61 profile links only; no bulk outreach or purchased links.

## Review after 7–14 days

In Search Console, compare submitted versus indexed canonical pages and review reasons for exclusions. Record queries, search impressions and clicks for the home and each service page; treat early counts as directional. Separately count inquiries that identify a real project, budget or timeline, and note the referring page or UTM where voluntarily available. Review CTA friction and mobile metrics before changing copy. Do not infer rankings from a small initial sample.

No analytics events were added: no analytics platform or event collection approval was found in the repo. When authorized, send only event name, page and service category for successful inquiries and CTA clicks; never send form fields, email addresses, names or brief text.
