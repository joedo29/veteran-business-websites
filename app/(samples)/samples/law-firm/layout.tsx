import type { Metadata } from 'next'
import Link from 'next/link'
import NavLinks from '@/components/samples/NavLinks'
import SampleBanner from '@/components/samples/SampleBanner'
import s from './site.module.css'

export const metadata: Metadata = { title: { default: 'Harbor Point Law | Jacksonville Estate & Business Attorney (sample site)', template: '%s | Harbor Point Law (sample site)' } }

const base = '/samples/law-firm'
const links = [
  { href: base, label: 'Home' },
  { href: `${base}/estate-planning`, label: 'Estate Planning' },
  { href: `${base}/business-law`, label: 'Business Law' },
  { href: `${base}/attorney`, label: 'The Attorney' },
  { href: `${base}/faq`, label: 'Questions' },
  { href: `${base}/consultation`, label: 'Consultation' },
]

export default function LawLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.site}>
      <SampleBanner name="Harbor Point Law" />
      <div className={s.shell}>
        <aside className={s.side}>
          <Link href={base} className={s.firm}>
            <span>Harbor Point</span>
            <em>Law</em>
          </Link>
          <nav className={s.sideNav} aria-label="Harbor Point Law"><NavLinks links={links} /></nav>
          <div className={s.sideFoot}>
            <a href="tel:+19045550153">(904) 555-0153</a>
            <span>Jacksonville, Florida</span>
          </div>
        </aside>
        <header className={s.top}>
          <Link href={base} className={s.firm}><span>Harbor Point</span> <em>Law</em></Link>
          <details className={s.menu}>
            <summary>Menu</summary>
            <nav aria-label="Harbor Point Law mobile"><NavLinks links={links} /></nav>
          </details>
        </header>
        <div className={s.content}>
          <main>{children}</main>
          <footer className={s.footer}>
            <p>Harbor Point Law, PLLC · 50 North Laura Street, Jacksonville, Florida · (904) 555-0153</p>
            <p>The hiring of a lawyer is an important decision that should not be based solely on advertisements. This is a sample site for a fictional firm and offers no legal advice.</p>
          </footer>
        </div>
      </div>
    </div>
  )
}
