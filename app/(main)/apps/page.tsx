import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Reveal from '@/components/Reveal'
import ScreenRail from '@/components/ScreenRail'
import { apps } from '@/lib/apps'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Apps by Joe Do: Money Muster, Habit Muster, Scan Muster and more',
  description:
    'Apps for iPhone, iPad and Mac built by Joe Do: Money Muster for budgets and net worth, Habit Muster for daily habits and streaks, Scan Muster for scanning and signing documents, Tool Muster for measuring and materials, Photo Muster for freeing up photo storage, Plant Muster for identifying plants, Hello Pip for toddlers, Pocket QR for QR code signs and safer scanning, and Lights Out for sleep and focus. No accounts, ads or tracking.',
  alternates: { canonical: '/apps' },
  openGraph: {
    title: `Apps by Joe Do | ${site.name}`,
    description: 'Money Muster, Habit Muster, Scan Muster, Tool Muster, Photo Muster, Plant Muster, Hello Pip, Pocket QR and Lights Out: small, private apps for iPhone, iPad and Mac.',
    url: '/apps',
  },
}

const jsonLd = [
  ...apps.map((a) => ({
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: a.name,
    description: a.description,
    applicationCategory: a.category,
    operatingSystem: a.os,
    image: `${site.url}/images/apps/${a.slug}/icon.png`,
    url: a.appStoreUrl ?? a.detailsUrl,
    author: { '@type': 'Person', name: site.owner },
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
  })),
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
      { '@type': 'ListItem', position: 2, name: 'Apps', item: `${site.url}/apps` },
    ],
  },
]

export default function AppsPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="apx-hero">
        <div className="container apx-hero-inner">
          <p className="apx-kicker">Apps by {site.owner}</p>
          <h1 className="apx-hero-title">
            Small apps,
            <br />
            <span>made with care.</span>
          </h1>
          <p className="apx-hero-lead">
            When I am not building websites, I build apps for iPhone, iPad and Mac. None of them need an account, show
            ads or track you, and each app&rsquo;s privacy page says exactly what stays on your device.
          </p>
          <ul className="apx-hero-icons" style={{ ['--n' as string]: apps.length, ['--m' as string]: apps.length % 4 !== 0 && apps.length % 3 === 0 ? 3 : 4 }}>
            {apps.map((a, i) => (
              <li key={a.slug} style={{ ['--i' as string]: i }}>
                <a href={`#${a.slug}`}>
                  <Image src={`/images/apps/${a.slug}/icon.png`} alt="" width={512} height={512} sizes="96px" priority />
                  <span>{a.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── ONE SECTION PER APP ── */}
      {apps.map((a) => (
        <section key={a.slug} id={a.slug} className={`apx apx-${a.theme}`} aria-labelledby={`${a.slug}-title`}>
          <Reveal className="container apx-head">
            <Image className="apx-icon" src={`/images/apps/${a.slug}/icon.png`} alt={`${a.name} app icon`} width={512} height={512} sizes="104px" />
            <p className="apx-status">{a.status === 'available' ? 'On the App Store' : 'Coming to the App Store'}</p>
            <h2 id={`${a.slug}-title`} className="apx-title">{a.name}</h2>
            <p className="apx-tagline">{a.tagline}</p>
            <p className="apx-desc">{a.description}</p>
            <ul className="apx-meta">
              {a.meta.map((m) => <li key={m}>{m}</li>)}
            </ul>
            <div className="apx-ctas">
              {a.appStoreUrl ? (
                <a className="apx-btn apx-btn-solid" href={a.appStoreUrl} target="_blank" rel="noopener">
                  View on the App Store
                </a>
              ) : (
                <span className="apx-btn apx-btn-soon">Coming soon</span>
              )}
              <a className="apx-link" href={a.detailsUrl} target="_blank" rel="noopener">
                Details and privacy <span aria-hidden="true">›</span>
              </a>
            </div>
          </Reveal>

          {a.stage.length > 0 && (
            <Reveal className="apx-stage">
              {a.stage.map((s, i) => (
                <figure key={s.src} className={`apx-shot apx-shot-${i}`}>
                  <Image src={s.src} alt={s.alt} width={s.w} height={s.h} sizes="(min-width: 900px) 300px, 46vw" />
                </figure>
              ))}
            </Reveal>
          )}

          {a.more.length > 0 && <ScreenRail shots={a.more} name={a.name} />}

          {a.features.length > 0 && (
            <Reveal className="container apx-features-wrap">
              <h3 className="apx-features-title">What it does</h3>
              <ul className="apx-features">
                {a.features.map((f, i) => (
                  <li key={f} style={{ ['--i' as string]: i }}>{f}</li>
                ))}
              </ul>
            </Reveal>
          )}
        </section>
      ))}

      {/* ── CTA ── */}
      <section className="cta-band">
        <div className="container cta-inner">
          <h2 className="display">Want a website built with the same care?</h2>
          <p>I design, build, host and maintain websites for veteran-owned businesses for a flat ${site.price} a month.</p>
          <div className="cta-actions">
            <Link href="/contact" className="btn btn-gold">Request Your Website</Link>
            <a href={site.bookingUrl} className="btn btn-ghost" target="_blank" rel="noopener">Book a 20-Minute Call</a>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
