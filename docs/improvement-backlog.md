# Weekly improvement backlog

Goal: make dogtagsites.com a little better every week. One small, shippable improvement per run
(runs Mondays 3:17 AM Central; Joe switched from daily to weekly on 2026-12-02).
Benchmark: the first Google result for "website design near me" (a Colorado Springs agency,
reviewed 2026-12-02). Our edge over them: $50/month with no upfront fee vs. their $1,850+ one-time
price, and a focus on veteran-owned businesses.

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

- [ ] Hero trust strip: replace "Month to month" with three short facts visitors scan first:
      no setup fee, month to month, your domain stays yours.
- [ ] Mobile sticky call-to-action bar on the homepage ("Request your website"), hidden on desktop.
- [ ] Enrich the homepage structured data: `areaServed` (United States), `priceRange`, `founder`,
      `sameAs` (soldiertomillionaire.com), `makesOffer` with the $50/month plan.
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
- [ ] Breadcrumb structured data on `/about`, `/contact` and any guide or industry pages.
- [ ] About page: add a short "How I work" list (one point of contact, preview before launch,
      month to month) and a link to Soldier to Millionaire.
- [ ] Per-page Open Graph titles and descriptions for every route.

## Needs Joe (blocked until he answers)

- [ ] **Free mockup offer?** The competitor's main hook is "free custom mockup, pay only if you
      approve." Decide if you want an equivalent, e.g. "free homepage preview before your first
      payment."
- [ ] **Real testimonials.** Ask Ivan (Corchos) and the Do Quang Sang site owner for a 1–2 sentence
      quote and permission to use their name. Never invent or paraphrase reviews.
- [ ] **Google Business Profile** for Dogtag Sites, then ask happy customers for Google reviews.
- [ ] **Google Search Console and Bing Webmaster Tools**: verify dogtagsites.com and submit
      `https://dogtagsites.com/sitemap.xml`.
- [ ] **Primary domain**: in Vercel set `dogtagsites.com` (no www) as primary and redirect `www`.
- [ ] **Where you are based** (city/state) for a "Serving veteran-owned businesses nationwide from
      ___" line and the structured data.

## Done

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
