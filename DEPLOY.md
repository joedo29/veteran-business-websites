# Deploy

## 1. Vercel
1. vercel.com → Add New → Project → import this GitHub repo. Framework preset: Next.js (auto).
2. Environment variables (see `.env.local.example`):
   - `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_TO` (the inbox that receives website requests)
   - `NEXT_PUBLIC_SITE_URL` is optional; the site defaults to https://dogtagsites.com
3. Deploy. Every push to `main` redeploys automatically.

## 2. Domain (after purchase)
1. Vercel → Project → Settings → Domains → add the apex and `www`.
2. At the registrar: apex `A` → `76.76.21.21`, `www` `CNAME` → the value Vercel shows.
3. Redeploy so the site picks up the domain. (No URL variable needed; it defaults to dogtagsites.com.)

## 3. Contact form email (Resend)
1. Add the domain in Resend → Domains and add its DKIM/SPF records at the registrar.
2. Set `RESEND_FROM_EMAIL="Dogtag Sites <website@dogtagsites.com>"`.
