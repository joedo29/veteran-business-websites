# Dogtag Sites (dogtagsites.com)

Next.js 15 App Router + TypeScript. Marketing site for Joe Do's website service for
veteran-owned businesses: design, build, hosting and maintenance for a flat $50/month.
Deployed on Vercel from `main`.

- Brand name, price, URL, feature list, process steps, portfolio and FAQ all live in `lib/site.ts`.
  Logo: concept B "stamped tag" (`components/Logo.tsx`, favicon `app/icon.svg`, share image
  `app/opengraph-image.png`, brand PNGs in `public/brand/`). Wordmark font is JetBrains Mono (`--font-mono`).
- Fonts are self-hosted from npm (Fontsource) via `app/(main)/fonts.css` and `app/(samples)/fonts.css`.
  Never use `next/font/google`: Google sometimes serves extensionless font URLs and it breaks Vercel builds.
- Routes: `/`, `/about`, `/contact`, `/privacy`, `/apps`, `/service-area`, `/web-design/<city>-co`.
- `/apps` showcases Joe's own iPhone/iPad/Mac apps (Apple-style sections, data in `lib/apps.ts`, images in
  `public/images/apps/<slug>/` copied from soldiertomillionaire.com). Only Pocket QR, Lights Out and Habit Muster are on the App Store;
  keep the others marked "Coming to the App Store" until Joe says they are live.
- Contact form posts to `app/api/contact/route.ts`, which delivers
  through Gmail SMTP (nodemailer, `GMAIL_USER` + `GMAIL_APP_PASSWORD`), optional Resend and optional Discord
  webhook; it succeeds if any configured channel delivers. Env vars in `.env.local.example`.
- Two route groups with separate root layouts: `app/(main)` is the marketing site (header, footer,
  `globals.css`); `app/(samples)` holds the fictional sample sites at `/samples/<slug>` with their own
  `samples.css` and fonts. Navigating between the two groups does a full page load; that is expected.
- Sample sites: each of the 10 samples is its own small site in `app/(samples)/samples/<slug>/` with its
  own `layout.tsx` (header, nav, footer), `site.module.css`, page count (1 to 6 pages) and information
  architecture. Do not merge them back into a shared template; the point is that they look unrelated.
  Shared pieces live in `components/samples/` only: `SampleBanner` (required at the top of every sample),
  `SampleForm` (never sends anything) and `NavLinks` (active-page marking). Fonts for all samples are
  declared in `app/(samples)/fonts.css`. `lib/samples.ts` lists each sample's slug and pages for reference;
  homepage card copy (name, category, location, description, order) lives in `lib/portfolio.ts`.
  Every sample is `noindex`, has no JSON-LD, uses 555-01xx phone numbers, and says it is fictional.
  Photos are public domain / CC0 from Openverse, in `public/images/samples/photos/`, credited in
  `public/images/samples/photos/CREDITS.md`. Card screenshots live in `public/images/samples/<slug>.jpg`
  (1200x750, desktop home page with the sample banner hidden).
- Homepage `#work` ("Sites I've built") shows real projects and sample sites together in one grid, data in
  `lib/portfolio.ts`, rendered by `components/Portfolio.tsx` with category filters. No "Sample site" badge on
  the cards (owner's decision); every card opens in a new tab. The "fictional business" banner stays at the
  top of every sample site itself. Never describe the samples as clients or add reviews/results for them.
- `components/Timeline.tsx` is the scroll-driven timeline (filling gold line, focused item, count-up stats,
  pinned chapter panel on desktop). Used on `/about` (dark), the homepage "What's included" (dark, `included` + `tag` in `lib/site.ts`)
  and the homepage "How it works" (`theme="light"`,
  steps and their `tag` in `lib/site.ts`). Keep it working without JS and with reduced motion.
- `components/RevealGrid.tsx` is the card grid reveal (cards rise in, gold rule draws, outlined number fills),
  used for "Four things I work for" on `/about` (under Joe's statement, `.creed`) and "The situation" on the homepage
  (`columns={3}`). Keep his statement as he wrote it; refer to his family as "my wife and daughter", not by name.
- Palette and fonts match soldiertomillionaire.com (army `#2D4A1E`, gold `#C9A84C`, Bebas Neue + DM Sans).
- Mobile first. Check every change at phone width (390px) with no horizontal scroll.
- Copy rules (same as soldiertomillionaire.com): no negative parallelism ("not just X, it's Y"),
  no unsupported claims, no decorative em dashes. Joe enlisted in the U.S. Army in January 2026;
  describe him as a soldier, never as a veteran.
- `git add` specific files, never `-A`. Push to `origin main` after every commit.
- Ongoing improvements: `docs/improvement-backlog.md` holds the prioritized weekly improvement list, the
  items blocked on Joe, and a log. Follow its rules when picking up an improvement.
