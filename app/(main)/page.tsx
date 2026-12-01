import Image from 'next/image'
import Link from 'next/link'
import { faqs, included, site, steps, work } from '@/lib/site'
import { samples, sectors } from '@/lib/samples'

const host = new URL(site.url).host

const gallery = [
  {
    name: 'Olive & Valor',
    sector: 'Food Service',
    industry: 'Mediterranean restaurant',
    city: 'Colorado Springs, CO',
    href: 'https://restaurant-business-rho.vercel.app/',
    domain: 'restaurant-business-rho.vercel.app',
    image: '/images/work/olive-valor.jpg',
    external: true,
    pages: ['Home', 'Menu', 'Print menu'],
  },
  ...samples.map((s) => ({
    name: s.name,
    sector: s.sector,
    industry: s.industry,
    city: s.city,
    href: `/samples/${s.slug}`,
    domain: `${host}/samples/${s.slug}`,
    image: `/images/samples/${s.slug}.jpg`,
    external: false,
    pages: s.pages,
  })),
]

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
            <ul className="hero-proof">
              <li><span>★</span> Built by a U.S. Army soldier</li>
              <li><span>★</span> Software engineer by trade</li>
              <li><span>★</span> Month to month</li>
            </ul>
          </div>

          <div className="dogtag" aria-label={`Plan summary: $${site.price} per month`}>
            <div className="dogtag-hole" aria-hidden="true" />
            <p className="dogtag-label">Website Service Plan</p>
            <p className="dogtag-price">
              <span className="cur">$</span>{site.price}<span className="per">/mo</span>
            </p>
            <ul className="dogtag-list">
              <li>Custom design, mobile first</li>
              <li>Hosting + SSL included</li>
              <li>Up to 5 pages</li>
              <li>Contact form to your inbox</li>
              <li>Monthly content updates</li>
            </ul>
            <Link href="/contact" className="btn btn-army btn-block">Enlist Your Business</Link>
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
          <div className="cards-3">
            <article className="card">
              <p className="card-num">01</p>
              <h3>No website yet</h3>
              <p>The customer searches, finds a competitor with a website, and calls them instead.</p>
            </article>
            <article className="card">
              <p className="card-num">02</p>
              <h3>A DIY site nobody updates</h3>
              <p>You pay a site builder every month, but the hours, photos and prices are from two years ago because you never have time.</p>
            </article>
            <article className="card">
              <p className="card-num">03</p>
              <h3>An agency quote you can&apos;t justify</h3>
              <p>A large upfront bill for the build, then hourly charges every time you want a change.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ── INCLUDED ── */}
      <section id="included" className="section section-dark camo">
        <div className="container">
          <p className="eyebrow">Your $50 a month covers</p>
          <h2 className="section-title light">Everything a small business site needs.</h2>
          <div className="cards-3">
            {included.map((item) => (
              <article key={item.title} className="card card-dark">
                <span className="card-icon" aria-hidden="true">✓</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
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

      {/* ── PROCESS ── */}
      <section id="process" className="section">
        <div className="container">
          <p className="eyebrow eyebrow-army">How it works</p>
          <h2 className="section-title">Four steps from briefing to live site.</h2>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title} className="step">
                <span className="step-badge">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── WORK ── */}
      <section id="work" className="section section-cream">
        <div className="container">
          <p className="eyebrow eyebrow-army">Recent work</p>
          <h2 className="section-title">Sites I&apos;ve built.</h2>
          <p className="section-lead">
            Each one is built and hosted the same way your site would be: code on GitHub, deployed on Vercel, updated by me.
          </p>
          <div className="work-grid work-grid-2">
            {work.map((w) => (
              <a key={w.name} href={w.url} target="_blank" rel="noopener" className="work-card">
                <div className="browser" aria-hidden="true">
                  <div className="browser-bar">
                    <span className="browser-dots"><i /><i /><i /></span>
                    <span className="browser-url">{w.domain}</span>
                  </div>
                  <div className="browser-shot">
                    <Image src={w.image} alt="" width={1200} height={750} sizes="(min-width: 680px) 45vw, 92vw" />
                  </div>
                </div>
                <div className="work-body">
                  <p className="work-type">{w.type}</p>
                  <h3>{w.name}</h3>
                  <p>{w.body}</p>
                  <ul className="work-tags">
                    {w.tags.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                  <span className="work-link">Visit site ↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── SAMPLES ── */}
      <section id="samples" className="section">
        <div className="container">
          <p className="eyebrow eyebrow-army">Sample sites</p>
          <h2 className="section-title">A sample for the industries veterans run most.</h2>
          <p className="section-lead">
            Veterans owned 304,823 U.S. employer businesses in 2021. The most common sectors were professional services
            ({sectors[0].firms.toLocaleString('en-US')} firms), construction ({sectors[1].firms.toLocaleString('en-US')}), health care
            ({sectors[2].firms.toLocaleString('en-US')}) and retail ({sectors[3].firms.toLocaleString('en-US')}), according to the{' '}
            <a href="https://www.census.gov/library/stories/2024/11/veteran-owned-businesses.html" target="_blank" rel="noopener" className="text-link">
              U.S. Census Bureau&apos;s 2022 Annual Business Survey
            </a>
            . I built a sample site for each. The businesses are fictional. Yours would be built around your real business.
          </p>
          <div className="work-grid">
            {gallery.map((g, i) => (
              <a
                key={g.name}
                href={g.href}
                {...(g.external ? { target: '_blank', rel: 'noopener' } : {})}
                className={`work-card sample-card${i === 0 ? ' work-featured' : ''}`}
              >
                <div className="browser" aria-hidden="true">
                  <div className="browser-bar">
                    <span className="browser-dots"><i /><i /><i /></span>
                    <span className="browser-url">{g.domain}</span>
                  </div>
                  <div className="browser-shot">
                    <Image src={g.image} alt="" width={1200} height={750} sizes={i === 0 ? '(min-width: 960px) 440px, (min-width: 680px) 90vw, 92vw' : '(min-width: 960px) 340px, (min-width: 680px) 45vw, 92vw'} />
                  </div>
                </div>
                <div className="work-body">
                  <span className="work-badge">★ Sample site</span>
                  <p className="work-type">{g.sector}</p>
                  <h3>{g.name}</h3>
                  <p>{g.industry} · {g.city}</p>
                  <p className="sample-pages">
                    <b>{g.pages.length === 1 ? 'Single page' : `${g.pages.length} pages`}</b>
                    {g.pages.length > 1 && <> · {g.pages.join(' · ')}</>}
                  </p>
                  <span className="work-link">View sample {g.external ? '↗' : '→'}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT TEASER ── */}
      <section className="section">
        <div className="container about-grid">
          <div className="about-photo">
            <Image src="/images/joe-do.jpg" alt="Joe Do in U.S. Army uniform" width={1023} height={1537} sizes="(min-width: 860px) 380px, 90vw" />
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
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-band">
        <div className="container cta-inner">
          <h2 className="display">Ready to get your business online?</h2>
          <p>Tell me about your business. I&apos;ll reply within 2 business days to set up a 20-minute briefing call.</p>
          <Link href="/contact" className="btn btn-gold">Request Your Website</Link>
        </div>
      </section>
    </>
  )
}
