'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import Logo from './Logo'
import { nav, site } from '@/lib/site'

export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className="nav">
      <Link href="/" aria-label={`${site.name} home`} onClick={() => setOpen(false)}>
        <Logo />
      </Link>

      <nav className="nav-desktop" aria-label="Main">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="nav-link" aria-current={pathname === n.href ? 'page' : undefined}>
            {n.label}
          </Link>
        ))}
        <Link href="/contact" className="nav-link nav-cta">Get Started</Link>
      </nav>

      <a href={site.phoneHref} className="nav-phone" aria-label={`Call ${site.phone}`}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1z"/></svg>
        <span>{site.phone}</span>
      </a>

      <button
        className="nav-hamburger"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span className={`burger ${open ? 'is-open' : ''}`} />
      </button>

      {open && (
        <nav id="mobile-menu" className="nav-drawer" aria-label="Mobile">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="drawer-link" onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-gold drawer-cta" onClick={() => setOpen(false)}>
            Get Started · ${site.price}/mo
          </Link>
          <a href={site.phoneHref} className="btn btn-ghost drawer-call">Call or text {site.phone}</a>
        </nav>
      )}
    </header>
  )
}
