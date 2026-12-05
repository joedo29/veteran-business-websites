# Deploy

## 1. Vercel
1. vercel.com → Add New → Project → import this GitHub repo. Framework preset: Next.js (auto).
2. Environment variables (see `.env.local.example`):
   - `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `CONTACT_TO` for the contact form (see section 3)
   - Optional: `DISCORD_WEBHOOK_URL`, or `RESEND_API_KEY` + `RESEND_FROM_EMAIL` on a verified domain
   - `NEXT_PUBLIC_SITE_URL` is optional; the site defaults to https://dogtagsites.com
3. Deploy. Every push to `main` redeploys automatically.

## 2. Domain (after purchase)
1. Vercel → Project → Settings → Domains → add the apex and `www`.
2. At the registrar: apex `A` → the value Vercel shows (currently `216.198.79.1`), `www` `CNAME` → the value Vercel shows.
   Keep a single apex A record.
3. Redeploy so the site picks up the domain. (No URL variable needed; it defaults to dogtagsites.com.)

## 3. Contact form delivery (free)
1. Gmail: turn on 2-Step Verification for the Google account, create an App Password at
   https://myaccount.google.com/apppasswords, and set `GMAIL_USER` (the Gmail address) and
   `GMAIL_APP_PASSWORD` (the 16 characters) in Vercel. `CONTACT_TO` is optional (defaults to GMAIL_USER).
2. Optional backup alert: create a Discord webhook in a private channel and set `DISCORD_WEBHOOK_URL`.
3. Redeploy, then submit the form on the live site. Problems show in Vercel → Logs as
   "Contact delivery problems".
4. Resend is optional; it needs a verified sending domain (one per free account).
