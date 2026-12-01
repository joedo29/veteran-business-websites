import type { Metadata } from 'next'
import Link from 'next/link'
import NavLinks from '@/components/samples/NavLinks'
import SampleBanner from '@/components/samples/SampleBanner'
import s from './site.module.css'

export const metadata: Metadata = { title: { default: 'Ledger & Oak | Tax & Bookkeeping, Norfolk VA (sample site)', template: '%s | Ledger & Oak (sample site)' } }

const base = '/samples/tax-accounting'
const links = [
  { href: base, label: 'Home' },
  { href: `${base}/services`, label: 'Services & Fees' },
  { href: `${base}/military`, label: 'Military Taxes' },
  { href: `${base}/contact`, label: 'Contact' },
]

export default function TaxLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.site}>
      <SampleBanner name="Ledger & Oak" />
      <header className={s.header}>
        <Link href={base} className={s.brand}>
          <span className={s.mono}>L<i>&amp;</i>O</span>
          <span className={s.firm}>Ledger &amp; Oak</span>
          <span className={s.tag}>Tax · Bookkeeping · Payroll</span>
        </Link>
        <nav className={s.nav} aria-label="Ledger & Oak"><NavLinks links={links} /></nav>
      </header>
      <main>{children}</main>
      <footer className={s.footer}>
        <div className={s.rule} />
        <div className={s.footerIn}>
          <p><b>Ledger &amp; Oak Tax and Bookkeeping</b><br />410 Granby Street, Suite 3<br />Norfolk, Virginia</p>
          <p><a href="tel:+17575550127">(757) 555-0127</a><br />Mon–Fri 9–5 · Tax season Mon–Sat 8–7</p>
          <p>Veteran-owned · Angela Brooks, EA<br />U.S. Navy, 2005–2013</p>
        </div>
        <p className={s.fine}>© {new Date().getFullYear()} Ledger &amp; Oak · Sample site · Not tax advice</p>
      </footer>
    </div>
  )
}
