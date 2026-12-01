import type { Metadata } from 'next'
import Link from 'next/link'
import NavLinks from '@/components/samples/NavLinks'
import SampleBanner from '@/components/samples/SampleBanner'
import s from './site.module.css'
import TextSize from './TextSize'

export const metadata: Metadata = { title: { default: 'Homefront Home Care | Clarksville, TN (sample site)', template: '%s | Homefront Home Care (sample site)' } }

const base = '/samples/home-care'
const links = [
  { href: base, label: 'Home' },
  { href: `${base}/services`, label: 'Our Care' },
  { href: `${base}/paying-for-care`, label: 'Paying for Care' },
  { href: `${base}/careers`, label: 'Careers' },
]

export default function HomeCareLayout({ children }: { children: React.ReactNode }) {
  return (
    <TextSize banner={<SampleBanner name="Homefront Home Care" />}>
      <header className={s.header}>
        <Link href={base} className={s.logo}>
          <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path d="M24 6 4 22h6v20h28V22h6z" fill="#8E3B5C" /><path d="M24 36s-9-5.5-9-11a4.8 4.8 0 0 1 9-2.4A4.8 4.8 0 0 1 33 25c0 5.5-9 11-9 11z" fill="#F3C27A" /></svg>
          <span>Homefront<small>Home Care</small></span>
        </Link>
        <a href="tel:+19315550186" className={s.bigPhone}><small>Talk to a care coordinator</small>(931) 555-0186</a>
      </header>
      <nav className={s.nav} aria-label="Homefront"><NavLinks links={links} /></nav>
      <main>{children}</main>
      <footer className={s.footer}>
        <div className={s.footIn}>
          <div>
            <p className={s.footName}>Homefront Home Care</p>
            <p>Non-medical in-home care for seniors in Montgomery County, Tennessee. Veteran-owned by Teresa Gaines, former U.S. Army combat medic.</p>
          </div>
          <div>
            <p><b>Office</b> Mon–Fri 8 am – 5 pm</p>
            <p><b>Care visits</b> 7 days a week</p>
            <p><b>On-call</b> 24/7 for clients</p>
          </div>
        </div>
        <p className={s.fine}>© {new Date().getFullYear()} Homefront Home Care · Sample site</p>
      </footer>
    </TextSize>
  )
}
