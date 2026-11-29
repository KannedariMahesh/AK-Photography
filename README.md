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

## Deploy to Cloudflare Pages
1. Create a free Cloudflare account, a Git repository, and install the dependencies. Run `npx wrangler login`.
2. Configure the Pages project to build with `npm run build` and publish `dist/ak/browser`. Deploy the root `functions` directory alongside the frontend.
3. Set the following server-side environment variables in Pages and redeploy. Use the ignored `.dev.vars` for local previews.

| Channel | Settings |
| --- | --- |
| Email (Resend) | Secret `RESEND_API_KEY`, verified sender `ENQUIRY_FROM`, owner inbox `STUDIO_EMAIL` |
| WhatsApp (Meta Cloud API) | Secret `WA_TOKEN`, business sender phone number ID `WA_PHONE_ID`, supported Graph API version `WA_VERSION`, owner's opted-in WhatsApp recipient number in international digits `STUDIO_WHATSAPP`, approved positional template name `WA_TEMPLATE` and matching language code `WA_LANGUAGE` |

Each valid submission attempts both studio notifications. The customer selects how the studio should reply. Configure the WhatsApp owner recipient separately from the API sender. The template must have eight body parameters in order: reference, name, service, venue, date, duration, customer contact (email or WhatsApp number) and notes. An example body is “New studio enquiry {{1}}. Customer: {{2}}. Shoot: {{3}}. Venue: {{4}}. Date: {{5}}. Duration: {{6}}. Reply to: {{7}}. Notes: {{8}}. Please follow up with the customer.”

For email enquiries use Reply in the studio inbox. For WhatsApp enquiries open a conversation with the customer number included in the alert. Acceptance by either provider returns the enquiry reference. A partial failure is logged on the Pages Function with the reference and channel statuses. Check provider delivery logs for final delivery. Email retries reuse the provider idempotency key. If a WhatsApp response is lost, a manual retry may send another alert bearing the same reference.

## Before launch
Supply a verified WhatsApp number and owner email, approved still images and Instagram post links, confirmed services/coverage/FAQs, and hosting account details. Confirm publication permission for the two featured wedding recordings. Check the mobile image crop, keyboard navigation, mobile menu, responsive layouts and a real production submission in the deployed preview.
