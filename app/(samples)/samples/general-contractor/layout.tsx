import type { Metadata } from 'next'
import Link from 'next/link'
import NavLinks from '@/components/samples/NavLinks'
import SampleBanner from '@/components/samples/SampleBanner'
import s from './site.module.css'

export const metadata: Metadata = { title: { default: 'Steadfast Builders | Fayetteville Remodeling (sample site)', template: '%s | Steadfast Builders (sample site)' } }

const base = '/samples/general-contractor'
const links = [
  { href: `${base}/projects`, label: 'Projects' },
  { href: `${base}/process`, label: 'Process' },
  { href: `${base}/about`, label: 'About' },
  { href: `${base}/contact`, label: 'Contact' },
]

export default function GCLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.site}>
      <SampleBanner name="Steadfast Builders" />
      <header className={s.header}>
        <Link href={base} className={s.mark}>
          <span>Steadfast</span>
          <span>Builders</span>
        </Link>
        <nav className={s.navDesk} aria-label="Steadfast Builders">
          <NavLinks links={links} />
        </nav>
        <details className={s.navMobile}>
          <summary>Menu</summary>
          <nav aria-label="Steadfast Builders mobile">
            <NavLinks links={[{ href: base, label: 'Home' }, ...links]} />
          </nav>
        </details>
      </header>
      <main>{children}</main>
      <footer className={s.footer}>
        <div className={s.footerTop}>
          <p className={s.footerBig}>Let&apos;s build<br />something that lasts.</p>
          <Link href={`${base}/contact`} className={s.arrowLink}>Schedule a walk-through →</Link>
        </div>
        <div className={s.footerCols}>
          <p>Steadfast Builders LLC<br />NC Licensed General Contractor</p>
          <p>212 Hay Street<br />Fayetteville, NC</p>
          <p><a href="tel:+19105550162">(910) 555-0162</a><br />Mon–Fri 8–5</p>
          <p>Veteran-owned<br />U.S. Army, 82nd Airborne</p>
        </div>
        <p className={s.fine}>© {new Date().getFullYear()} Steadfast Builders · Sample site</p>
      </footer>
    </div>
  )
}
