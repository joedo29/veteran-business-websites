import Link from 'next/link'
import Logo from './Logo'
import { site } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p className="footer-tag">{site.tagline}</p>
          <p className="footer-phone">Call or text <a href={site.phoneHref}>{site.phone}</a></p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <Link href="/#included">What&apos;s Included</Link>
          <Link href="/#process">How It Works</Link>
          <Link href="/about">About Joe</Link>
          <Link href="/service-area">Service Area</Link>
          <Link href="/apps">Apps</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
          <a href={site.googleReviewUrl} target="_blank" rel="noopener">Review us on Google ↗</a>
          <a href={site.soldierToMillionaire} target="_blank" rel="noopener">Soldier to Millionaire ↗</a>
        </nav>
      </div>
      <div className="container footer-base">
        <span>© {new Date().getFullYear()} {site.name}. Built and run by {site.owner}.</span>
        <span className="stencil">Mission first. People always.</span>
      </div>
    </footer>
  )
}
