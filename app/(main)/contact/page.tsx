import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  alternates: { canonical: '/contact' },
  title: 'Request Your Website',
  description: `Tell Joe about your business and get a website built, hosted and maintained for $${site.price} a month.`,
}

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
    { '@type': 'ListItem', position: 2, name: 'Contact', item: `${site.url}/contact` },
  ],
}

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Get started</p>
          <h1 className="display">Request your website.</h1>
          <p className="lead">Fill this out and I&apos;ll reply within 2 business days, or skip ahead and book your 20-minute briefing call now.</p>
        </div>
      </section>
      <section className="section">
        <div className="container contact-grid">
          <ContactForm />
          <aside className="brief">
            <p className="brief-label">What happens next</p>
            <ol>
              <li>I read your request and look up your business online.</li>
              <li>We do a 20-minute briefing call.</li>
              <li>I build the site and send you a private preview link.</li>
              <li>You approve, we launch, and billing starts at ${site.price}/mo.</li>
            </ol>
            <div className="brief-book">
              <p>Ready to talk now? Pick a time for your briefing call.</p>
              <a href={site.bookingUrl} className="btn btn-gold btn-block" target="_blank" rel="noopener">
                Book a 20-Minute Call
              </a>
            </div>
            <p className="brief-call">
              Prefer to talk? Call or text <a href={site.phoneHref}>{site.phone}</a>
            </p>
          </aside>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
    </>
  )
}
