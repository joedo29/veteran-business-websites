import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { CSSProperties } from 'react'
import { getSample, samples } from '@/lib/samples'
import { site } from '@/lib/site'
import SampleForm from './SampleForm'

export const dynamicParams = false

export function generateStaticParams() {
  return samples.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getSample((await params).slug)
  if (!s) return {}
  return {
    title: `${s.name} (sample site) | ${site.name}`,
    description: `A sample ${s.industry.toLowerCase()} website built by ${site.name}. ${s.name} is a fictional business.`,
    // Fictional businesses: keep them out of search results.
    robots: { index: false, follow: true },
  }
}

const fonts = {
  oswald: 'var(--f-oswald)', playfair: 'var(--f-playfair)',
  montserrat: 'var(--f-montserrat)', barlow: 'var(--f-barlow)', lora: 'var(--f-lora)',
  inter: 'var(--f-inter)', source: 'var(--f-source)',
}

const upper = new Set(['oswald', 'barlow'])

function Star() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path fill="currentColor" d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" />
    </svg>
  )
}

export default async function SamplePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSample((await params).slug)
  if (!s) notFound()

  const style = {
    '--p': s.theme.primary,
    '--a': s.theme.accent,
    '--d': s.theme.dark,
    '--l': s.theme.light,
    '--on-p': s.theme.onPrimary,
    '--r': `${s.radius}px`,
    '--fh': fonts[s.heading],
    '--fb': fonts[s.body],
    '--tt': upper.has(s.heading) ? 'uppercase' : 'none',
  } as CSSProperties
  const tel = `tel:+1${s.phone.replace(/\D/g, '')}`

  return (
    <div className={`sx sx-${s.variant}`} style={style}>
      <div className="sx-banner">
        <span><strong>Sample site.</strong> {s.name} is a fictional business, built by {site.name} to show what your site could look like.</span>
        <Link href="/contact">Get a site like this for ${site.price}/mo →</Link>
      </div>

      <header className="sx-header">
        <div className="sx-wrap sx-header-in">
          <a href="#top" className="sx-brand">
            <span className="sx-mark" aria-hidden="true">{s.short.charAt(0)}</span>
            <span className="sx-brand-name">{s.short}</span>
          </a>
          <nav className="sx-nav" aria-label="Sample site">
            <a href="#services">{s.servicesTitle}</a>
            <a href="#about">About</a>
            <a href="#visit">Hours</a>
          </nav>
          <a href={tel} className="sx-btn sx-btn-p sx-call">{s.phone}</a>
        </div>
      </header>

      <section id="top" className="sx-hero">
        {s.variant !== 'split' && (
          <div className="sx-hero-bg">
            <Image src={s.hero} alt="" fill priority sizes="100vw" />
          </div>
        )}
        <div className="sx-wrap sx-hero-in">
          <div className="sx-hero-copy">
            <p className="sx-badge"><Star /> {s.badge}</p>
            <h1>{s.headline}</h1>
            <p className="sx-sub">{s.sub}</p>
            <div className="sx-actions">
              <a href="#contact" className="sx-btn sx-btn-a">{s.cta}</a>
              <a href={tel} className="sx-btn sx-btn-ghost">Call {s.phone}</a>
            </div>
          </div>
          {s.variant === 'split' && (
            <div className="sx-hero-photo">
              <Image src={s.hero} alt="" fill priority sizes="(min-width: 900px) 45vw, 100vw" />
            </div>
          )}
        </div>
      </section>

      <div className="sx-trust">
        <ul className="sx-wrap">
          {s.trust.map((t) => <li key={t}><Star /> {t}</li>)}
        </ul>
      </div>

      <section id="services" className="sx-section">
        <div className="sx-wrap">
          <p className="sx-eyebrow">{s.industry} · {s.city}</p>
          <h2>{s.servicesTitle}</h2>
          <div className="sx-services">
            {s.services.map((sv, i) => (
              <article key={sv.title} className="sx-card">
                <span className="sx-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{sv.title}</h3>
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="sx-section sx-about">
        <div className="sx-wrap sx-about-in">
          <div className="sx-about-photo">
            <Image src={s.photo} alt="" fill sizes="(min-width: 900px) 45vw, 100vw" />
          </div>
          <div>
            <p className="sx-eyebrow">Meet the owner</p>
            <h2>{s.owner.name}</h2>
            <p className="sx-service"><Star /> {s.owner.service}</p>
            <p>{s.owner.story}</p>
            <ul className="sx-why">
              {s.why.map((w) => (
                <li key={w.title}><strong>{w.title}.</strong> {w.body}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="visit" className="sx-section sx-visit">
        <div className="sx-wrap sx-visit-in">
          <div>
            <p className="sx-eyebrow">Service area</p>
            <h2>Where we work</h2>
            <p>{s.area}</p>
          </div>
          <div className="sx-hours">
            <h3>Hours</h3>
            <dl>
              {s.hours.map(([d, h]) => (
                <div key={d}><dt>{d}</dt><dd>{h}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="contact" className="sx-section sx-contact">
        <div className="sx-wrap sx-contact-in">
          <div>
            <h2>{s.cta}</h2>
            <p>Send a message and we will reply within one business day, or call <a href={tel}>{s.phone}</a>.</p>
          </div>
          <SampleForm cta={s.cta} />
        </div>
      </section>

      <footer className="sx-footer">
        <div className="sx-wrap sx-footer-in">
          <span>© {new Date().getFullYear()} {s.name} · {s.city} · <Star /> {s.badge}</span>
          <span>Sample site by <Link href="/">{site.name}</Link></span>
        </div>
      </footer>
    </div>
  )
}
