import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cities, getCity, state } from '@/lib/cities'
import { included, site } from '@/lib/site'

type Props = { params: Promise<{ city: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCity((await params).city)
  if (!c) return {}
  const title = `Web Design in ${c.name}, ${state.abbr}`
  const description = `Website design, hosting and monthly updates for small and veteran-owned businesses in ${c.name}, ${state.name}. A flat $${site.price} a month with no setup fee.`
  return {
    title,
    description,
    alternates: { canonical: `/web-design/${c.slug}` },
    openGraph: { title: `${title} | ${site.name}`, description, url: `/web-design/${c.slug}` },
  }
}

export default async function CityPage({ params }: Props) {
  const c = getCity((await params).city)
  if (!c) notFound()
  const url = `${site.url}/web-design/${c.slug}`
  const nearby = c.nearby.map(getCity).filter((n) => n !== undefined)

  const faqs = [
    {
      q: `Do you meet with clients in ${c.name}?`,
      a: `I work with every client by phone, text and video call, so there is no office to drive to. We start with a 20-minute briefing call, and you review your site on a private preview link from your phone.`,
    },
    {
      q: `Will my site show up when people in ${c.name} search for my business?`,
      a: `No one can promise a ranking. I set up the Google basics on every site: page titles and descriptions that name your services and ${c.name}, a sitemap, and business details Google can read. For local searches, pair the site with a Google Business Profile, and I link the two together.`,
    },
    {
      q: `How much does a website cost in ${c.name}?`,
      a: `With Dogtag Sites it is $${site.price} a month, with no setup fee. That covers the design, the build, hosting and your monthly updates, and you can cancel any month.`,
    },
  ]

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `Web design in ${c.name}, ${state.abbr}`,
      serviceType: 'Website design, hosting and maintenance',
      url,
      provider: { '@type': 'ProfessionalService', name: site.name, url: site.url, telephone: '+1-425-449-3635' },
      areaServed: { '@type': 'City', name: `${c.name}, ${state.name}` },
      offers: { '@type': 'Offer', price: site.price, priceCurrency: 'USD', description: 'Monthly plan: design, hosting and updates' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
        { '@type': 'ListItem', position: 2, name: 'Service area', item: `${site.url}/service-area` },
        { '@type': 'ListItem', position: 3, name: `${c.name}, ${state.abbr}`, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/service-area">Service area</Link>{' '}
            <span aria-hidden="true">/</span> <span aria-current="page">{c.name}</span>
          </nav>
          <p className="eyebrow">{c.county} · {state.name}</p>
          <h1 className="display">Web design in {c.name}, {state.abbr}.</h1>
          <p className="lead">
            Websites for small and veteran-owned businesses in {c.name}, designed, built, hosted and maintained for a flat{' '}
            <strong>${site.price} a month</strong>. No setup fee, and changes are one text message away.
          </p>
          <div className="hero-actions">
            <Link href="/contact" className="btn btn-gold">Request Your Website</Link>
            <a href={site.phoneHref} className="btn btn-ghost">Call {site.phone}</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container container-narrow prose">
          <h2>Websites for {c.name} businesses</h2>
          {c.intro.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          {c.military && (
            <div className="city-note">
              <p className="city-note-label">★ Military community</p>
              <p>{c.military}</p>
            </div>
          )}
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <p className="eyebrow eyebrow-army">Ideas for your site</p>
          <h2 className="section-title">What works for {c.name} customers.</h2>
          <div className="city-cards">
            {c.ideas.map((it, i) => (
              <div className="city-card" key={it.title}>
                <span className="city-card-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{it.title}</h3>
                <p>{it.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container container-narrow">
          <p className="eyebrow eyebrow-army">Your ${site.price} a month covers</p>
          <h2 className="section-title">Everything a small business site needs.</h2>
          <ul className="city-included">
            {included.map((it) => (
              <li key={it.title}><strong>{it.title}.</strong> {it.body}</li>
            ))}
          </ul>
          <p className="city-more">
            See <Link href="/#process">how it works</Link> and <Link href="/#work">sites I&apos;ve built</Link>, or read{' '}
            <Link href="/about">about me</Link>.
          </p>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container container-narrow">
          <p className="eyebrow eyebrow-army">Questions</p>
          <h2 className="section-title">Web design in {c.name}: FAQ.</h2>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          {nearby.length > 0 && (
            <div className="city-nearby">
              <p className="city-note-label">Also serving nearby</p>
              <ul>
                {nearby.map((n) => (
                  <li key={n.slug}><Link href={`/web-design/${n.slug}`}>Web design in {n.name}</Link></li>
                ))}
                <li><Link href="/service-area">All Colorado cities</Link></li>
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <h2 className="display">Ready to get your {c.name} business online?</h2>
          <p>Tell me about your business. I&apos;ll reply within 2 business days to set up a 20-minute briefing call.</p>
          <div className="cta-actions">
            <Link href="/contact" className="btn btn-gold">Request Your Website</Link>
            <a href={site.bookingUrl} className="btn btn-ghost" target="_blank" rel="noopener">Book a 20-Minute Call</a>
            <a href={site.phoneHref} className="btn btn-ghost">Call {site.phone}</a>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
