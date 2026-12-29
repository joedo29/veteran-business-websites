// Brand: Dogtag Sites (dogtagsites.com). Change the name or URL here and the whole site follows.
const DEFAULT_URL = 'https://dogtagsites.com'

// Accepts "dogtagsites.com", "www.dogtagsites.com/", "https://dogtagsites.com" or nothing, and always
// returns a full https URL without a trailing slash. A bad value falls back to the default instead of
// failing the build (new URL() throws on a value with no protocol).
function siteUrl(raw: string | undefined) {
  const value = raw?.trim()
  if (!value) return DEFAULT_URL
  try {
    return new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`).origin
  } catch {
    return DEFAULT_URL
  }
}

export const site = {
  name: 'Dogtag Sites',
  short: 'Dogtag',
  url: siteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  owner: 'Joe Do',
  phone: '(425) 449-3635',
  phoneHref: 'tel:+14254493635',
  smsHref: 'sms:+14254493635',
  price: 50,
  tagline: 'Websites for veteran-owned businesses. Built, hosted and maintained for $50 a month.',
  description:
    'Joe Do, a U.S. Army soldier and software engineer, designs, builds, hosts and maintains websites for veteran-owned businesses for a flat $50 a month.',
  soldierToMillionaire: 'https://soldiertomillionaire.com',
  // 20-minute briefing call booking page (Cal.com)
  bookingUrl: 'https://cal.com/soldiertomillionaire/20-minute-briefing',
  // Google Business Profile: review link (asks the visitor to sign in and leave a review) and the profile itself
  googleReviewUrl: 'https://g.page/r/CZtLJY5FxG7WEAI/review',
  googleProfileUrl: 'https://www.google.com/maps?cid=15451503174571346843',
}

export const nav = [
  { href: '/#included', label: "What's Included" },
  { href: '/#process', label: 'How It Works' },
  { href: '/#work', label: 'Work' },
  { href: '/apps', label: 'Apps' },
  { href: '/about', label: 'About' },
  { href: '/#faq', label: 'FAQ' },
]

export const included = [
  {
    title: 'Custom design',
    tag: 'Designed for phones first',
    body: 'Built around your business, your colors and your logo. Every page is designed for phones first, because that is where most of your customers will find you.',
  },
  {
    title: 'Hosting and SSL',
    tag: 'Secure and included',
    body: 'Your site runs on Vercel, the same platform I use for my own sites. The padlock in the browser (HTTPS) is included.',
  },
  {
    title: 'Up to 5 pages',
    tag: 'The pages that matter',
    body: 'A typical setup is Home, Services, About, Gallery and Contact. Need something different? We pick the 5 that matter for your customers.',
  },
  {
    title: 'Contact form to your inbox',
    tag: 'Leads straight to your email',
    body: 'Customers fill out a form on your site and the request lands in your email, with spam filtering built in.',
  },
  {
    title: 'Google basics',
    tag: 'Set up for Google',
    body: 'Page titles, descriptions, a sitemap and business details written so Google can read and list your site.',
  },
  {
    title: 'Monthly updates',
    tag: 'Text me a change',
    body: 'Text me or email me a change: new hours, a new photo, a price update. I make it. You never log into anything.',
  },
]

export const steps = [
  {
    title: 'Briefing',
    tag: 'A 20-minute call',
    body: 'A 20-minute call. You tell me what you do, who your customers are and what you want them to do when they land on your site.',
  },
  {
    title: 'Build',
    tag: 'Private preview link',
    body: 'I design and build the site. You get a private preview link to review on your phone and send back changes.',
  },
  {
    title: 'Launch',
    tag: 'Your site goes live',
    body: 'Once you approve, I connect your domain and the site goes live. I help you register a domain if you do not have one yet.',
  },
  {
    title: 'Maintain',
    tag: 'Every month after',
    body: 'Every month after launch I keep the site online and make your updates. Your job is running the business.',
  },
]

export const comparison = {
  columns: ['Dogtag Sites', 'DIY site builder', 'Typical agency'],
  rows: [
    ['Upfront cost', '$0', '$0', 'A one-time build fee, often in the thousands'],
    ['Monthly cost', '$50, everything included', 'A plan fee, plus your time', 'Hosting and update fees vary'],
    ['Who builds it', 'Me, a software engineer', 'You', 'The agency team'],
    ['Changes and updates', 'Text or email me, included', 'You make them', 'Often billed per change'],
    ['Hosting and SSL', 'Included', 'Included in the plan', 'Varies'],
    ['Your domain', 'Registered in your name', 'Yours', 'Check the contract'],
    ['If you leave', 'Keep your domain and get your site files', 'Rebuild somewhere else', 'Check the contract'],
  ],
  note: 'General comparison. Builder plans and agency contracts vary, so read the terms before you sign anything.',
}

export const faqs = [
  {
    q: 'Who is this for?',
    a: 'Veteran-owned small businesses come first. I also build for military spouses and service members running a business on the side. If you are not in the military community and want a site, reach out anyway.',
  },
  {
    q: 'Is there a setup fee?',
    a: 'No. The $50 a month covers the design, the build, hosting and monthly updates.',
  },
  {
    q: 'Do I own my domain name?',
    a: 'Yes. The domain is registered in your name. Registrars charge roughly $10 to $20 a year for a .com, and you pay them directly.',
  },
  {
    q: 'Is there a contract?',
    a: 'Month to month. If you cancel, your domain stays yours and I will hand over your site files.',
  },
  {
    q: 'What if I need more than 5 pages or an online store?',
    a: 'Tell me what you need on the briefing call. Larger sites, online booking and online stores are quoted separately so the $50 plan stays simple.',
  },
  {
    q: 'How does $50 a month compare to hiring an agency?',
    a: 'Many local agencies charge a one-time build fee in the thousands, then bill separately for hosting and changes. Here there is no upfront fee. $50 a month is $600 a year, and it covers the build, hosting and your monthly updates.',
  },
  {
    q: 'Is hosting included?',
    a: 'Yes. Hosting on Vercel, the SSL certificate (the padlock in the browser) and security updates are all part of the $50.',
  },
  {
    q: 'I already have a website. Will I lose my Google rankings if you rebuild it?',
    a: 'I keep your existing page addresses where possible and set up redirects for any that change, so links and search results keep working. I did this when I moved Corchos Hardwood Floors off its old site builder.',
  },
  {
    q: 'How long does it take?',
    a: 'It depends on how quickly I get your photos and details. You review the site on a private preview link first, and it goes live only after you approve it.',
  },
  {
    q: 'Can I edit the site myself?',
    a: 'You do not need to. Send me the change and I make it. That keeps the site fast, secure and consistent.',
  },
]
