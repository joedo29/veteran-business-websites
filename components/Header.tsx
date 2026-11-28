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
        </nav>
      )}
    </header>
  )
}
