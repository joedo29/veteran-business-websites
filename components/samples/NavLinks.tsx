'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Renders a sample site's nav links and marks the current page with aria-current,
// which each site's stylesheet uses for its own active style.
export default function NavLinks({ links, className }: { links: { href: string; label: string }[]; className?: string }) {
  const pathname = usePathname()
  return (
    <>
      {links.map((l) => (
        <Link key={l.href} href={l.href} className={className} aria-current={pathname === l.href ? 'page' : undefined}>
          {l.label}
        </Link>
      ))}
    </>
  )
}
