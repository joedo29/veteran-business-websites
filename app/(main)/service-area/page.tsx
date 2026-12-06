import type { Metadata } from 'next'
import Link from 'next/link'
import { cities, plannedCities, regions, state } from '@/lib/cities'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Service Area: Web Design Across Colorado',
  description: `Website design, hosting and monthly updates for small and veteran-owned businesses across Colorado, from Denver and Colorado Springs to Fort Collins. $${site.price} a month, no setup fee.`,
  alternates: { canonical: '/service-area' },
}

export default function ServiceArea() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: site.name,
    url: site.url,
    telephone: '+1-425-449-3635',
    areaServed: [
      { '@type': 'State', name: state.name },
      ...cities.map((c) => ({ '@type': 'City', name: `${c.name}, ${state.name}` })),
      { '@type': 'Country', name: 'United States' },
    ],
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Service area</p>
          <h1 className="display">Web design across {state.name}.</h1>
          <p className="lead">
            I design, build, host and maintain websites for small and veteran-owned businesses in every corner of {state.name}, for a
            flat <strong>${site.price} a month</strong>. Everything happens by phone, text and video call, so your city is never too far.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow eyebrow-army">Find your city</p>
          <h2 className="section-title">Colorado cities I serve.</h2>
          <div className="area-regions">
            {regions.map((r) => {
              const list = cities.filter((c) => c.region === r)
              if (!list.length) return null
              return (
                <div className="area-region" key={r}>
                  <h3>{r}</h3>
                  <ul>
                    {list.map((c) => (
                      <li key={c.slug}>
                        <Link href={`/web-design/${c.slug}`}>
                          <span>Web design in {c.name}, {state.abbr}</span>
                          <small>{c.county}</small>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>

          <div className="area-more">
            <h3>Also serving</h3>
            <p>{plannedCities.join(' · ')}, and the rest of {state.name}.</p>
            <p>
              Outside {state.name}? I work with veteran-owned businesses anywhere in the United States.{' '}
              <Link href="/contact">Tell me about yours</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <h2 className="display">Don&apos;t see your city? Reach out anyway.</h2>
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
