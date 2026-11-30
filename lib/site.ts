// Brand name and domain are placeholders until a domain is purchased.
// Change them here and everything on the site follows.
export const site = {
  name: 'Squared Away Sites',
  short: 'Squared Away',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://squaredawaysites.com',
  owner: 'Joe Do',
  price: 50,
  tagline: 'Websites for veteran-owned businesses. Built, hosted and maintained for $50 a month.',
  description:
    'Joe Do, a U.S. Army soldier and software engineer, designs, builds, hosts and maintains websites for veteran-owned businesses for a flat $50 a month.',
  soldierToMillionaire: 'https://soldiertomillionaire.com',
}

export const nav = [
  { href: '/#included', label: "What's Included" },
  { href: '/#process', label: 'How It Works' },
  { href: '/#work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/#faq', label: 'FAQ' },
]

export const included = [
  {
    title: 'Custom design',
    body: 'Built around your business, your colors and your logo. Every page is designed for phones first, because that is where most of your customers will find you.',
  },
  {
    title: 'Hosting and SSL',
    body: 'Your site runs on Vercel, the same platform I use for my own sites. The padlock in the browser (HTTPS) is included.',
  },
  {
    title: 'Up to 5 pages',
    body: 'A typical setup is Home, Services, About, Gallery and Contact. Need something different? We pick the 5 that matter for your customers.',
  },
  {
    title: 'Contact form to your inbox',
    body: 'Customers fill out a form on your site and the request lands in your email, with spam filtering built in.',
  },
  {
    title: 'Google basics',
    body: 'Page titles, descriptions, a sitemap and business details written so Google can read and list your site.',
  },
  {
    title: 'Monthly updates',
    body: 'Text me or email me a change: new hours, a new photo, a price update. I make it. You never log into anything.',
  },
]

export const steps = [
  {
    title: 'Briefing',
    body: 'A 20-minute call. You tell me what you do, who your customers are and what you want them to do when they land on your site.',
  },
  {
    title: 'Build',
    body: 'I design and build the site. You get a private preview link to review on your phone and send back changes.',
  },
  {
    title: 'Launch',
    body: 'Once you approve, I connect your domain and the site goes live. I help you register a domain if you do not have one yet.',
  },
  {
    title: 'Maintain',
    body: 'Every month after launch I keep the site online and make your updates. Your job is running the business.',
  },
]

export const work = [
  {
    name: 'Olive & Valor',
    type: 'Restaurant · Veteran-owned concept',
    badge: '★ Sample site',
    url: 'https://restaurant-business-rho.vercel.app/',
    domain: 'restaurant-business-rho.vercel.app',
    image: '/images/work/olive-valor.jpg',
    body: 'A sample I built to show what your site could look like if you run a veteran-owned restaurant. Brand, online menu with dietary tags, a military discount program, catering info, hours and map, plus a print-ready PDF menu.',
    tags: ['Restaurant site', 'Online menu', 'Print menu'],
  },
  {
    name: 'Corchos Hardwood Floors',
    type: 'Local service business · Auburn, WA',
    url: 'https://www.corchoshardwoodfloors.com',
    domain: 'corchoshardwoodfloors.com',
    image: '/images/work/corchos.jpg',
    body: 'Moved the business off a paid site builder onto a custom site. Photo portfolio, product collections and a contact form that emails the owner directly.',
    tags: ['Business site', 'Photo gallery', 'Contact form'],
  },
  {
    name: 'Do Quang Sang',
    type: 'Author & personal site',
    url: 'https://doquangsang.vercel.app/',
    domain: 'doquangsang.vercel.app',
    image: '/images/work/doquangsang.jpg',
    body: 'Moved a writer’s site off Strikingly onto a fast custom site. 65 philosophy essays carried over with their original links, plus quotes, poems and a book page.',
    tags: ['Site migration', 'Blog', 'Vietnamese'],
  },
  {
    name: 'Soldier to Millionaire',
    type: 'My own brand · Personal finance',
    url: 'https://soldiertomillionaire.com',
    domain: 'soldiertomillionaire.com',
    image: '/images/work/stm.jpg',
    body: 'My personal finance site for service members. Blog, newsletter and free calculators for military retirement, promotion points and mortgage payoff.',
    tags: ['Blog', 'Newsletter', 'Calculators'],
  },
  {
    name: 'Hẹn Hò',
    type: 'Web app · Online community',
    url: 'https://henho.co',
    domain: 'henho.co',
    image: '/images/work/henho.jpg',
    body: 'A bilingual Vietnamese and English community for singles. Member accounts, profile photos, real-time messaging and safety tools for reporting and blocking.',
    tags: ['Member accounts', 'Messaging', 'Bilingual'],
  },
]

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
    q: 'Can I edit the site myself?',
    a: 'You do not need to. Send me the change and I make it. That keeps the site fast, secure and consistent.',
  },
]
