import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { comparison, faqs, included, site, steps } from '@/lib/site'
import Portfolio from '@/components/Portfolio'
import Timeline from '@/components/Timeline'
import RevealGrid from '@/components/RevealGrid'
import SwingTag from '@/components/SwingTag'

export const metadata: Metadata = { alternates: { canonical: '/' } }

// FAQ structured data so search engines (and AI answers) can read the questions directly.
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}

export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">For veteran-owned businesses</p>
            <h1 className="display">
              You run the business.<br />
              <span className="gold">I&apos;ll handle the website.</span>
            </h1>
            <p className="lead">
              I design, build, host and maintain a professional website for your business for a flat{' '}
              <strong>${site.price} a month</strong>. No setup fee, no software to learn, and changes are one text message away.
            </p>
            <div className="hero-actions">
              <Link href="/contact" className="btn btn-gold">Request Your Website</Link>
              <Link href="/#included" className="btn btn-ghost">See What&apos;s Included</Link>
            </div>
            <p className="hero-call">
              Prefer to talk? Call or text <a href={site.phoneHref}>{site.phone}</a>
            </p>
            <ul className="hero-proof">
              <li><span>★</span> Built by a U.S. Army soldier</li>
              <li><span>★</span> Software engineer by trade</li>
              <li><span>★</span> Month to month</li>
            </ul>
          </div>

          <div className="tag-stage">
            <SwingTag>
              <span className="tag-chain" aria-hidden="true"><i /><i /></span>
              <div className="dogtag" aria-label={`Plan summary: $${site.price} per month`}>
                <span className="dogtag-hole" aria-hidden="true" />
                <p className="dogtag-label">Website Service Plan</p>
                <p className="dogtag-price">
                  <span className="cur">$</span>{site.price}<span className="per">/MO</span>
                </p>
                <ul className="dogtag-list">
                  <li>Custom design, mobile first</li>
                  <li>Hosting + SSL included</li>
                  <li>Up to 5 pages</li>
                  <li>Contact form to your inbox</li>
                  <li>Monthly content updates</li>
                </ul>
                <Link href="/contact" className="btn btn-army btn-block dogtag-cta">Enlist Your Business</Link>
              </div>
            </SwingTag>
          </div>
        </div>
      </section>

      {/* ── PROBLEM ── */}
      <section className="section">
        <div className="container">
          <p className="eyebrow eyebrow-army">The situation</p>
          <h2 className="section-title">Your customers look you up before they call.</h2>
          <p className="section-lead">
            When someone hears about your business, the next thing they do is search for it on their phone. Small business owners
            I talk to usually land in one of three spots.
          </p>
          <RevealGrid
            columns={3}
            cards={[
              { title: 'No website yet', body: 'The customer searches, finds a competitor with a website, and calls them instead.' },
              { title: 'A DIY site nobody updates', body: 'You pay a site builder every month, but the hours, photos and prices are from two years ago because you never have time.' },
              { title: "An agency quote you can't justify", body: 'A large upfront bill for the build, then hourly charges every time you want a change.' },
            ]}
          />
        </div>
      </section>

      {/* ── INCLUDED ── */}
      <section id="included" className="section section-dark camo">
        <div className="container">
          <p className="eyebrow">Your $50 a month covers</p>
          <h2 className="section-title light">Everything a small business site needs.</h2>
          <Timeline items={included.map((it, i) => ({ when: String(i + 1).padStart(2, '0'), tag: it.tag, title: it.title, body: it.body }))} />
          <div className="why">
            <h3>Why only $50?</h3>
            <p>
              Your site runs on the same setup I use for my own sites. The code lives on GitHub and Vercel hosts it, so every change
              I make goes live in minutes. That setup costs very little to run, and I pass the savings to you. I am building this
              service to serve the military community, and a price most small businesses can say yes to is part of that.
            </p>
          </div>
        </div>
      </section>

      {/* ── COMPARE ── */}
      <section id="compare" className="section">
        <div className="container">
          <p className="eyebrow eyebrow-army">Compare your options</p>
          <h2 className="section-title">Three ways to get a website.</h2>
          <p className="section-lead">Most owners weigh doing it themselves, hiring an agency, or a monthly service. Here is how they stack up.</p>
          <div className="compare-wrap">
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">Feature</span></th>
                  {comparison.columns.map((c, i) => <th key={c} scope="col" className={i === 0 ? 'us' : undefined}>{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {comparison.rows.map(([label, ...cells]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {cells.map((c, i) => <td key={i} data-label={comparison.columns[i]} className={i === 0 ? 'us' : undefined}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="compare-note">{comparison.note}</p>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section id="process" className="section">
        <div className="container">
          <p className="eyebrow eyebrow-army">How it works</p>
          <h2 className="section-title">Four steps from briefing to live site.</h2>
          <Timeline
            theme="light"
            items={steps.map((st, i) => ({ when: String(i + 1).padStart(2, '0'), tag: st.tag, title: st.title, body: st.body }))}
          />
        </div>
      </section>

      {/* ── WORK ── */}
      <section id="work" className="section section-cream">
        <div className="container">
          <p className="eyebrow eyebrow-army">Work</p>
          <h2 className="section-title">Sites I&apos;ve built.</h2>
          <p className="section-lead">
            Restaurants, contractors, law and tax offices, clinics and shops, built for the industries veterans run most. Every
            one is built and hosted the same way your site would be: code on GitHub, deployed on Vercel, updated by me.
          </p>
          <Portfolio />
        </div>
      </section>

      {/* ── ABOUT TEASER ── */}
      <section className="section">
        <div className="container about-grid">
          <div className="about-photo">
            <Image src="/images/joe-do-2.jpg" alt="Joe Do in U.S. Army uniform" width={1023} height={1537} sizes="(min-width: 860px) 380px, 90vw" />
          </div>
          <div>
            <p className="eyebrow eyebrow-army">Who builds your site</p>
            <h2 className="section-title">I&apos;m Joe Do. Soldier, software engineer, small business ally.</h2>
            <p>
              I came to America from Vietnam in 2008 with no money and limited English. I worked three jobs while studying computer
              science, then spent years building websites and mobile apps as a software developer, and later working as a data
              engineer in healthcare IT at Duke University.
            </p>
            <p>
              In January 2026 I enlisted in the U.S. Army. The people I serve with, and the veterans who came before us, are the
              people I want to help most. Many of them run a business or want to start one. A good website is one of the cheapest
              ways to bring in customers, and it is a skill I already have.
            </p>
            <Link href="/about" className="btn btn-army">Read My Story</Link>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="section section-cream">
        <div className="container container-narrow">
          <p className="eyebrow eyebrow-army">Questions</p>
          <h2 className="section-title">Frequently asked.</h2>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-band">
        <div className="container cta-inner">
          <h2 className="display">Ready to get your business online?</h2>
          <p>Tell me about your business. I&apos;ll reply within 2 business days to set up a 20-minute briefing call.</p>
          <div className="cta-actions">
            <Link href="/contact" className="btn btn-gold">Request Your Website</Link>
            <a href={site.bookingUrl} className="btn btn-ghost" target="_blank" rel="noopener">Book a 20-Minute Call</a>
            <a href={site.phoneHref} className="btn btn-ghost">Call {site.phone}</a>
          </div>
          <p className="cta-area">
            Serving businesses across Colorado, from Denver to Colorado Springs and Pueblo, and veteran-owned businesses
            nationwide. <Link href="/service-area">Find your city</Link>
          </p>
        </div>
      </section>
    </>
  )
}
