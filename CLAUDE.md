# Squared Away Sites (working name)

Next.js 15 App Router + TypeScript. Marketing site for Joe Do's website service for
veteran-owned businesses: design, build, hosting and maintenance for a flat $50/month.
Deployed on Vercel from `main`.

- Brand name, price, URL, feature list, process steps, portfolio and FAQ all live in `lib/site.ts`.
  The brand name and domain are placeholders until a domain is purchased.
- Routes: `/`, `/about`, `/contact`, `/privacy`. Contact form posts to `app/api/contact/route.ts` (Resend).
- Palette and fonts match soldiertomillionaire.com (army `#2D4A1E`, gold `#C9A84C`, Bebas Neue + DM Sans).
- Mobile first. Check every change at phone width (390px) with no horizontal scroll.
- Copy rules (same as soldiertomillionaire.com): no negative parallelism ("not just X, it's Y"),
  no unsupported claims, no decorative em dashes. Joe enlisted in the U.S. Army in January 2026;
  describe him as a soldier, never as a veteran.
- `git add` specific files, never `-A`. Push to `origin main` after every commit.
