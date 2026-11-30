# AK Photography · Ongole

## Run locally
Use Node 24.15 or later in the 24.x series and npm. From the extracted ak-photography folder:
```sh
npm install
npm run build
npm run preview
```
Open the localhost URL Wrangler prints (usually http://localhost:8788). This serves the Angular app and Pages Functions. Use .dev.vars for local provider settings. Run node tests/api.mjs for mocked delivery checks.

## Edit the site
- src/app/content/studio.ts contains studio contact settings, copy, service areas, service choices, navigation destinations, stories, films, and FAQs.
- Set studio.whatsapp to the verified WhatsApp number with country code, digits only. The empty default hides outbound chat. Visitors can still request a WhatsApp reply via the form. Set studio.email separately.
- For a local hero image place landscape and mobile crops in public/images/ and set hero.image and hero.mobile to /images/hero.webp and /images/hero-mobile.webp. Adjust focus/mobileFocus and alt. Replace the preview disclosure in src/app/features/home.html when approved assets are live.
- Copy a Story in the stories array, assign a unique slug and enabled category, select a service from studio.services, and supply ordered photos with an image path and descriptive alt text. The first image is the cover. Set demo:false only for approved work. Remove the demo records before launch. Empty categories disappear.
- Film cards play 30-second excerpts. Configure each studio recording with its YouTube id, title and startSeconds in src/app/content/studio.ts. The films page links to the studio’s YouTube Shorts tab.
- To enable the Instagram photo grid, set INSTAGRAM_USER_ID and INSTAGRAM_ACCESS_TOKEN in Cloudflare Pages for the studio’s professional Instagram account. Locally, put these two settings in the ignored .dev.vars file and restart npm start. The Angular development server runs the Instagram feed handler at /api/instagram. The token requires instagram_business_basic through Instagram Login. Refresh it before expiry. /api/instagram returns up to 24 recent posts with photo, carousel or video previews. The homepage displays up to twenty Recent tiles and the portfolio shows the full feed. Tiles and Instagram icons open the studio profile in a new tab. The play button opens an in-app player for reels. The profile link opens the complete studio collection.
- Add an FAQ such as {question:'Where do you travel?',answer:'OWNER APPROVED ANSWER'} in studio.faqs. Update service areas, services, experience steps and biography in the same file.
- src/_tokens.scss controls colour, typography, gutter and mobile breakpoint. src/styles.scss contains page layouts. Route components are in src/app/features and reusable cards are in src/app/shared.
- src/app/core/enquiry-service.ts handles all API submissions. Change studio.api for another backend. The new API must allow the frontend origin, validate requests, support idempotency and return JSON containing reference after provider acceptance. If moving the existing function cross-origin, explicitly allow the intended origin and implement CORS preflight.

## Deploy to Cloudflare (Workers with static assets)
The site is deployed as a Cloudflare Worker that serves the Angular build as static assets. `worker.js` routes `/api/enquiries` and `/api/instagram` to the handlers in `functions/api`; everything else is served from `dist/ak/browser`, falling back to `index.html` for app routes.
1. Create a free Cloudflare account and connect this GitHub repository under Workers & Pages (Import a repository). Use build command `npm run build` and deploy command `npx wrangler deploy`, and set the build variable `NODE_VERSION` to `24`. Or deploy from your machine with `npx wrangler login`, `npm run build`, then `npm run deploy`.
2. Preview locally with `npm run build` then `npm run preview`.
3. Add the secrets under the Worker's Settings, Variables and Secrets (type Secret), and keep non-secret values in the `[vars]` section of `wrangler.toml`, because each deploy overwrites dashboard plain variables with the file. Redeploy afterwards. Use the ignored `.dev.vars` for local previews.

| Channel | Settings |
| --- | --- |
| Email (Resend) | Secret `RESEND_API_KEY`, verified sender `ENQUIRY_FROM`, owner inbox `STUDIO_EMAIL` |
| WhatsApp (Meta Cloud API) | Secret `WA_TOKEN`, business sender phone number ID `WA_PHONE_ID`, supported Graph API version `WA_VERSION`, owner's opted-in WhatsApp recipient number in international digits `STUDIO_WHATSAPP`, approved positional template name `WA_TEMPLATE` and matching language code `WA_LANGUAGE` |

Each valid submission attempts both studio notifications. The customer selects how the studio should reply. Configure the WhatsApp owner recipient separately from the API sender. The template must have eight body parameters in order: reference, name, service, venue, date, duration, customer contact (email or WhatsApp number) and notes. An example body is “New studio enquiry {{1}}. Customer: {{2}}. Shoot: {{3}}. Venue: {{4}}. Date: {{5}}. Duration: {{6}}. Reply to: {{7}}. Notes: {{8}}. Please follow up with the customer.”

For email enquiries use Reply in the studio inbox. For WhatsApp enquiries open a conversation with the customer number included in the alert. Acceptance by either provider returns the enquiry reference. A partial failure is logged on the Pages Function with the reference and channel statuses. Check provider delivery logs for final delivery. Email retries reuse the provider idempotency key. If a WhatsApp response is lost, a manual retry may send another alert bearing the same reference.

## Save enquiries in D1 (recommended)
Every valid enquiry is written to the `enquiries` table before email or WhatsApp is attempted, so a lead is never lost. The form succeeds if the enquiry was saved or any notification was accepted. A repeated send with the same key is answered without notifying twice.
1. In Cloudflare open Storage & Databases, D1, your database, Console, and run the SQL in `migrations/0001_enquiries.sql` once.
2. In `wrangler.toml` uncomment the `[[d1_databases]]` block and fill in your database name and ID, then commit and push.
3. Read enquiries in the same Console with `SELECT * FROM enquiries ORDER BY created_at DESC;`.

## Before launch
Supply a verified WhatsApp number and owner email, approved still images and Instagram post links, confirmed services/coverage/FAQs, and hosting account details. Confirm publication permission for the two featured wedding recordings. Check the mobile image crop, keyboard navigation, mobile menu, responsive layouts and a real production submission in the deployed preview.

## Cinematic redesign baseline

Before the redesign, the production build and postbuild passed. Angular estimated 85.58 kB initial transfer (308.87 kB raw). The API suite passed notification routing, validation, retries, duplicate submissions and D1 failure handling.

Regression checklist: home, portfolio filters and Instagram albums, story deep links and keyboard/swipe lightbox, films and click-to-load player, about, reviews and FAQ, enquiry fields and delivery states, Instagram preview fallback, contact and footer links, route metadata, skip link and mobile navigation.
