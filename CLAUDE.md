# Squared Away Sites (working name)

Next.js 15 App Router + TypeScript. Marketing site for Joe Do's website service for
veteran-owned businesses: design, build, hosting and maintenance for a flat $50/month.
Deployed on Vercel from `main`.

- Brand name, price, URL, feature list, process steps, portfolio and FAQ all live in `lib/site.ts`.
  The brand name and domain are placeholders until a domain is purchased.
- Routes: `/`, `/about`, `/contact`, `/privacy`. Contact form posts to `app/api/contact/route.ts` (Resend).
- Two route groups with separate root layouts: `app/(main)` is the marketing site (header, footer,
  `globals.css`); `app/(samples)` holds the fictional sample sites at `/samples/<slug>` with their own
  `samples.css` and fonts. Navigating between the two groups does a full page load; that is expected.
- Sample sites: one template (`app/(samples)/samples/[slug]/page.tsx`), data in `lib/samples.ts`
  (copy, colors, fonts, hero variant). Every sample shows a "Sample site / fictional business" banner,
  is `noindex`, has no JSON-LD, uses 555-01xx phone numbers, and its form sends nothing. Keep it that way.
  Photos are public domain / CC0 from Openverse, in `public/images/samples/photos/`, credited in
  `public/images/samples/photos/CREDITS.md`. Card screenshots live in `public/images/samples/<slug>.jpg`.
- Work section = real projects only. Samples section = sample sites, always badged "Sample site".
- Palette and fonts match soldiertomillionaire.com (army `#2D4A1E`, gold `#C9A84C`, Bebas Neue + DM Sans).
- Mobile first. Check every change at phone width (390px) with no horizontal scroll.
- Copy rules (same as soldiertomillionaire.com): no negative parallelism ("not just X, it's Y"),
  no unsupported claims, no decorative em dashes. Joe enlisted in the U.S. Army in January 2026;
  describe him as a soldier, never as a veteran.
- `git add` specific files, never `-A`. Push to `origin main` after every commit.
