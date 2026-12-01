import type { Metadata } from 'next'
import Link from 'next/link'
import NavLinks from '@/components/samples/NavLinks'
import SampleBanner from '@/components/samples/SampleBanner'
import s from './site.module.css'

export const metadata: Metadata = { title: { default: 'Sentinel IT | Managed IT & CMMC, Huntsville AL (sample site)', template: '%s | Sentinel IT (sample site)' } }

const base = '/samples/it-services'
const links = [
  { href: `${base}/services`, label: 'Services' },
  { href: `${base}/cmmc`, label: 'CMMC' },
  { href: `${base}/pricing`, label: 'Pricing' },
  { href: `${base}/contact`, label: 'Contact' },
]

export default function ITLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.site}>
      <SampleBanner name="Sentinel IT" />
      <header className={s.header}>
        <Link href={base} className={s.logo}><span className={s.dot} />sentinel<b>_it</b></Link>
        <nav className={s.nav} aria-label="Sentinel IT"><NavLinks links={links} /></nav>
        <Link href={`${base}/contact`} className={s.headerCta}>Free assessment</Link>
        <details className={s.menu}>
          <summary aria-label="Menu">≡</summary>
          <nav aria-label="Sentinel IT mobile"><NavLinks links={[{ href: base, label: 'Home' }, ...links]} /></nav>
        </details>
      </header>
      <main>{children}</main>
      <footer className={s.footer}>
        <div className={s.footerIn}>
          <div>
            <p className={s.logo}><span className={s.dot} />sentinel<b>_it</b></p>
            <p>Managed IT and cybersecurity for North Alabama. Veteran-owned. Founder Rob Castellano served 10 years in the U.S. Army Signal Corps.</p>
          </div>
          <div><h4>// help desk</h4><p>Mon–Fri 7am–7pm<br />24/7 emergency for plan clients<br /><a href="tel:+12565550179">(256) 555-0179</a></p></div>
          <div><h4>// office</h4><p>Cummings Research Park<br />Huntsville, AL</p></div>
        </div>
        <p className={s.fine}>© {new Date().getFullYear()} Sentinel IT Services · sample site · status: fictional</p>
      </footer>
    </div>
  )
}
