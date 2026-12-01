import type { Metadata } from 'next'
import Link from 'next/link'
import NavLinks from '@/components/samples/NavLinks'
import SampleBanner from '@/components/samples/SampleBanner'
import s from './site.module.css'

export const metadata: Metadata = { title: { default: 'Northstar Heating & Air | Tacoma HVAC (sample site)', template: '%s | Northstar Heating & Air (sample site)' } }

const base = '/samples/hvac'
const links = [
  { href: base, label: 'Home' },
  { href: `${base}/pricing`, label: 'Pricing' },
  { href: `${base}/book`, label: 'Book service' },
]

function Star() {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#1D4E89" />
      <path d="M16 5l2.6 7.4L26 13l-6 4.6L22 25l-6-4.4L10 25l2-7.4L6 13l7.4-.6z" fill="#fff" />
    </svg>
  )
}

export default function HvacLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.site}>
      <SampleBanner name="Northstar Heating & Air" />
      <div className={s.headerWrap}>
        <header className={s.header}>
          <Link href={base} className={s.logo}><Star /> Northstar<span>Heating &amp; Air</span></Link>
          <nav className={s.nav} aria-label="Northstar"><NavLinks links={links} /></nav>
          <a href="tel:+12535550118" className={s.phone}>(253) 555-0118</a>
        </header>
      </div>
      <main>{children}</main>
      <footer className={s.footer}>
        <div className={s.footerIn}>
          <p className={s.logo}><Star /> Northstar<span>Heating &amp; Air</span></p>
          <p>Veteran-owned. Owner Kevin Tran is a U.S. Air Force HVAC/R veteran.<br />WA contractor license on file.</p>
          <p>Mon–Fri 7:30–6 · Sat 9–3<br />No-heat emergencies: call anytime</p>
        </div>
        <p className={s.fine}>© {new Date().getFullYear()} Northstar Heating &amp; Air · Sample site</p>
      </footer>
      <div className={s.mobileBar}>
        <a href="tel:+12535550118">Call</a>
        <Link href={`${base}/book`}>Book online</Link>
      </div>
    </div>
  )
}
