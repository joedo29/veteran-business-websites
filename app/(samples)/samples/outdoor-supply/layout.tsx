import type { Metadata } from 'next'
import Link from 'next/link'
import NavLinks from '@/components/samples/NavLinks'
import SampleBanner from '@/components/samples/SampleBanner'
import s from './site.module.css'

export const metadata: Metadata = { title: { default: 'Ridgeline Outdoor Supply | Bozeman Fly Shop (sample site)', template: '%s | Ridgeline Outdoor (sample site)' } }

const base = '/samples/outdoor-supply'
const links = [
  { href: base, label: 'The Shop' },
  { href: `${base}/river-report`, label: 'River Report' },
  { href: `${base}/rentals`, label: 'Rentals' },
]

export default function OutdoorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.site}>
      <SampleBanner name="Ridgeline Outdoor Supply" />
      <header className={s.header}>
        <Link href={base} className={s.logo}>
          <svg viewBox="0 0 120 50" width="110" height="46" aria-hidden="true"><path d="M2 48 34 10l14 16 18-22 26 30 8-8 18 22z" fill="#2B3F28" /><path d="M58 18l8-14 10 12" fill="none" stroke="#F3EBDD" strokeWidth="3" /><path d="M2 48h116" stroke="#D86A26" strokeWidth="3" /></svg>
          <span>Ridgeline<small>Outdoor Supply · Bozeman, Montana</small></span>
        </Link>
        <nav className={s.tabs} aria-label="Ridgeline"><NavLinks links={links} /></nav>
      </header>
      <main>{children}</main>
      <footer className={s.footer}>
        <div className={s.footIn}>
          <p className={s.stampSmall}>Est. 2014 · Veteran-owned</p>
          <p>214 Main Street, downtown Bozeman · Free parking behind the store<br /><a href="tel:+14065550122">(406) 555-0122</a></p>
          <p>Owner Cole Henderson, U.S. Marine Corps, 2004–2012. Free veterans casting clinic, first Saturday of every month.</p>
        </div>
        <p className={s.fine}>© {new Date().getFullYear()} Ridgeline Outdoor Supply · Sample site</p>
      </footer>
    </div>
  )
}
