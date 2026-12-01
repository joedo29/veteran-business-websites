import type { Metadata } from 'next'
import Link from 'next/link'
import NavLinks from '@/components/samples/NavLinks'
import SampleBanner from '@/components/samples/SampleBanner'
import s from './site.module.css'

export const metadata: Metadata = { title: { default: 'Ironclad Roofing Co. | San Antonio Roofers (sample site)', template: '%s | Ironclad Roofing (sample site)' } }

const base = '/samples/roofing'
const links = [
  { href: base, label: 'Home' },
  { href: `${base}/services`, label: 'Services' },
  { href: `${base}/storm-damage`, label: 'Storm Damage' },
  { href: `${base}/free-estimate`, label: 'Free Estimate' },
]

function Shield() {
  return (
    <svg viewBox="0 0 40 44" width="34" height="38" aria-hidden="true">
      <path d="M20 2 37 8v13c0 11-7.5 18.5-17 21C10.5 39.5 3 32 3 21V8z" fill="#E8641F" />
      <path d="M10 24 20 15l10 9" stroke="#14171A" strokeWidth="4" fill="none" strokeLinejoin="miter" />
      <path d="M13 31h14" stroke="#14171A" strokeWidth="4" />
    </svg>
  )
}

export default function RoofingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.site}>
      <SampleBanner name="Ironclad Roofing Co." />
      <div className={s.utility}>
        <span>Serving Bexar County since 2012</span>
        <a href="tel:+12105550141"><b>24/7 storm line:</b> (210) 555-0141</a>
      </div>
      <header className={s.header}>
        <Link href={base} className={s.logo}>
          <Shield />
          <span>Ironclad<small>Roofing Co.</small></span>
        </Link>
        <nav className={s.nav} aria-label="Ironclad Roofing">
          <NavLinks links={links} />
        </nav>
        <Link href={`${base}/free-estimate`} className={s.headerCta}>Free Estimate</Link>
      </header>
      <main>{children}</main>
      <footer className={s.footer}>
        <div className={s.footerGrid}>
          <div>
            <div className={s.logo}><Shield /><span>Ironclad<small>Roofing Co.</small></span></div>
            <p>Veteran-owned roofing contractor. Owner Marcus Reyes served 8 years as a U.S. Army combat engineer.</p>
          </div>
          <div>
            <h4>Office</h4>
            <p>Mon–Fri 7:00 am – 6:00 pm<br />Sat 8:00 am – 2:00 pm<br />Storm emergencies 24/7</p>
          </div>
          <div>
            <h4>Service area</h4>
            <p>San Antonio, New Braunfels, Schertz, Boerne, Helotes and the rest of Bexar County.</p>
          </div>
        </div>
        <p className={s.footerBase}>© {new Date().getFullYear()} Ironclad Roofing Co. · Sample site</p>
      </footer>
    </div>
  )
}
