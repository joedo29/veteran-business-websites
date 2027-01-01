# Weekly improvement backlog

Goal: make dogtagsites.com a little better every week. One small, shippable improvement per run
(runs Mondays 3:17 AM Central; Joe switched from daily to weekly on 2026-12-02).
Benchmark: the first Google result for "website design near me" (a Colorado Springs agency,
reviewed 2026-12-02). Our edge over them: $50/month with no upfront fee vs. their $1,850+ one-time
price, and a focus on veteran-owned businesses.

## Focus: SEO (Joe, 2026-12-06)

Joe wants dogtagsites.com found when people search "web design" / "website design" plus a city.
SEO work comes first every run, ahead of other items. The main lever is local landing pages:

- City pages live in `lib/cities.ts` and render at `/web-design/<city>-co`; the hub is `/service-area`.
  To add a city, move it from `plannedCities` into `cities` with its own facts (county, region,
  landmarks or local economy, nearby military installations if any, 3 site ideas, nearby slugs) and
  add its slug to the `nearby` list of 1-2 neighboring pages. The sitemap picks it up automatically.
- All 20 Google Business Profile service areas have pages (done 2026-12-07): Arvada, Aurora, Denver,
  Parker, Pueblo, Fountain, Lakewood, Monument, Broomfield, Centennial, Castle Rock, Westminster,
  Penrose, Fairplay, Highlands Ranch, Manitou Springs, Colorado Springs, Cañon City,
  Security-Widefield, Woodland Park. Keep these pages. Lone Tree and the Northern Colorado pages are
  extra (not on the profile).
- Add **2 city pages per run** from `plannedCities`, closest to Colorado Springs first (Golden,
  Evergreen, Commerce City, Brighton, ...), then continue with other SEO items.
- Every city page must be genuinely different: Google treats name-swapped pages as doorway pages and
  can demote the whole site. Use only facts you can verify; when unsure, leave it out.
- Never imply an office or in-person presence in a city. Joe works remotely by phone, text and video.
- Other SEO items to work through between cities: internal links to city pages from relevant
  homepage/about copy, "web design for <industry>" pages, Open Graph images per page, page speed
  (Lighthouse), and checking Search Console data if Joe shares it.

## Rules for each run

1. Pick the **first unchecked item in "Up next"** that is not blocked. Do only that item (or split it
   and do the first part). Keep the change small enough to review in two minutes.
2. Follow `CLAUDE.md`: copy rules (no negative parallelism, no unsupported claims, no decorative em
   dashes), mobile first, Joe is a soldier (never "veteran"), samples are never called clients, no
   invented reviews, prices, stats or promises.
3. Verify before shipping: `npm run build` passes; Playwright check at 390px (no horizontal scroll)
   and 1440px; screenshot the changed section.
4. Check the item off here, add a line to the log at the bottom (date, what changed, why), and
   commit the change and this file together.
5. If an item needs something only Joe can provide, move it to "Needs Joe" with the exact question.

## Up next (Claude can do these)

- [ ] City pages, 2 per run, from `plannedCities` in `lib/cities.ts` (see Focus above).

- [ ] Hero trust strip: replace "Month to month" with three short facts visitors scan first:
      no setup fee, month to month, your domain stays yours.
- [ ] Mobile sticky call-to-action bar on the homepage ("Request your website"), hidden on desktop.
- [ ] Industry pages under `/websites-for/<industry>` (contractors, law and tax offices, restaurants,
      health care, retail). One per run. Each needs unique, useful copy: what that kind of business
      needs on its site, the matching sample site, and 3 industry FAQs. No thin copy-paste pages.
- [ ] Guide page: "What a small business website needs" checklist, written for owners, with a short
      section on listing VetCert (SBA veteran small business certification) status on the site.
- [ ] Guide page: "How much does a small business website cost?" comparing one-time builds,
      DIY builders and monthly services, with honest ranges and sources.
- [ ] Lighthouse audit (mobile) of `/`, `/about`, `/contact`; fix the top issue found. Repeat
      monthly as a separate item.
- [ ] Accessibility audit (axe-core via Playwright) of the same pages; fix the top issue found.
- [ ] Branded 404 page with links back to Work, Pricing and Contact.
- [ ] Breadcrumb structured data on any future guide or industry pages (about/contact done).
- [ ] About page: add a short "How I work" list (one point of contact, preview before launch,
      month to month) and a link to Soldier to Millionaire.
- [ ] Per-page Open Graph titles and descriptions for every route.

## Needs Joe (blocked until he answers)

- [ ] **Free mockup offer?** The competitor's main hook is "free custom mockup, pay only if you
      approve." Decide if you want an equivalent, e.g. "free homepage preview before your first
      payment."
- [ ] **Real testimonials.** Ask Ivan (Corchos) and the Do Quang Sang site owner for a 1–2 sentence
      quote and permission to use their name. Never invent or paraphrase reviews.
- [x] **Google Business Profile** created (2026-12-06). Review link and profile are in `lib/site.ts`.
- [ ] **Ask for Google reviews**: send the review link (`site.googleReviewUrl`) to Ivan (Corchos) and the
      Do Quang Sang site owner. Never invent or paraphrase reviews.
- [ ] **Google Search Console and Bing Webmaster Tools**: verify dogtagsites.com and submit
      `https://dogtagsites.com/sitemap.xml`.
- [ ] **Primary domain**: in Vercel set `dogtagsites.com` (no www) as primary and redirect `www`.
- [ ] **Search Console**: once the new pages deploy, request indexing for `/service-area` and
      resubmit the sitemap. Share the Performance report (queries) so runs can target real searches.
- [ ] **Where you are based** (city/state) for a "Serving veteran-owned businesses nationwide from
      ___" line and the structured data.

## Done

- [x] 2026-12-21 Breadcrumb structured data on `/about` and `/contact`.

- [x] 2026-12-14 Site-wide structured data: `areaServed` (Colorado, every city page, United States)
      and `priceRange`; `founder`, `sameAs` and the $50 offer were already there.

- [x] 2026-12-12 Canonical URLs on home, About, Contact and Privacy; robots.txt blocks `/api/`;
      sitemap no longer sends a fake lastModified (build time) for every page.

- [x] 2026-12-07 Homepage closing call-to-action links to `/service-area` ("Find your city").

- [x] 2026-12-02 Comparison section "Three ways to get a website" (Dogtag Sites vs. DIY builder vs.
      typical agency), stacked cards on phones.
- [x] 2026-12-02 Four new buyer FAQs (agency cost, hosting, keeping Google rankings on a rebuild,
      timeline).
- [x] 2026-12-02 FAQPage structured data so search engines and AI answers can read the FAQ.
- [x] 2026-12-02 Contact form "What do you need?" choice (new website / replace / refresh / not sure);
      the answer is added to the email subject so requests arrive pre-sorted.
- [x] 2026-12-02 Phone number (425) 449-3635 with tap-to-call: header, mobile menu, hero, closing
      call-to-action, contact page, footer and structured data.


## Log

- 2026-12-02: Reviewed the top "website design near me" result. Added the comparison section, four
  FAQs and FAQ structured data. Created this backlog.
- 2026-12-02 (daily run, test): Replaced the "Current website" question with "What do you need?" and
  put the answer in the email subject line, so Joe can see the type of job before opening the email.
- 2026-12-02: Joe provided his phone number; added call/text links site-wide. Schedule changed to weekly.
- 2026-12-06: SEO focus added at Joe's request. Built `/service-area` and 10 Colorado city pages
  (Denver, Colorado Springs, Lone Tree, Parker, Castle Rock, Highlands Ranch, Fort Collins, Loveland,
  Greeley, Longmont) with unique local copy, Service + Breadcrumb + FAQ structured data, canonical
  URLs and sitemap entries. Footer links to the service area.
- 2026-12-06: Joe shared his Google Business Profile and Cal.com booking link. Added "Book a 20-Minute
  Call" buttons (contact page, form success, every closing CTA), a "Review us on Google" footer link,
  and the profile in the structured data (`sameAs`).
- 2026-12-07: Added Aurora and Lakewood city pages (12 of 20), linked from Denver and Parker.
- 2026-12-07: Added 13 city pages so all 20 Google Business Profile service areas have one (25 city
  pages total). New "Southern Colorado" group on /service-area; neighbors cross-linked.
- 2026-12-07 (weekly run): Added Palmer Lake and Florence city pages (27 city pages), linked from
  Monument, Cañon City and Penrose. Homepage CTA now links to the service area. Found the homepage
  has no canonical URL; queued it as the next SEO item.
- 2026-12-12: Joe asked why some pages are not indexed. Live audit: all 32 sitemap URLs return 200;
  home/about/contact/privacy had no canonical (fixed). Sample sites are noindex on purpose; www/http
  and trailing-slash URLs redirect (expected "Page with redirect").
- 2026-12-14 (weekly run): Added Cripple Creek and Castle Pines city pages (29 city pages), linked
  from Woodland Park, Castle Rock and Lone Tree. Structured data now lists every served city.
- 2026-12-21 (weekly run): Added Littleton and Englewood city pages (31 city pages), linked from
  Highlands Ranch, Denver and Centennial. Breadcrumb structured data on About and Contact.
- 2026-12-28 (weekly run): Added Thornton and Boulder city pages (33 city pages), linked from
  Westminster, Broomfield and Longmont. 8 cities left in `plannedCities`.
- 2026-12-29: Added `/apps` (Hello Pip, Pocket QR, Lights Out) with SoftwareApplication JSON-LD, in nav, footer and sitemap. Joe to request indexing.
- 2026-12-29: Added Money Muster to `/apps` (first section, coming to the App Store).
- 2026-12-30: Added Habit Muster to `/apps` (second section, coming to the App Store).
- 2026-12-30: Added Scan Muster to `/apps` (third section, coming to the App Store).
- 2026-12-31: Lights Out approved by Apple; `/apps` now links to its App Store page.
- 2027-01-01: Added Tool Muster and Photo Muster to `/apps` (after Scan Muster, coming to the App Store).
- 2027-01-01: Habit Muster approved by Apple; `/apps` now links to its App Store page.
- 2027-01-01: Added Plant Muster to `/apps` (icon and summary only; add screenshots and features once published on soldiertomillionaire.com).
- 2027-01-01: Plant Muster screenshots and features added to `/apps`; /apps intro reworded since Plant Muster sends photos to identify them (with permission).
