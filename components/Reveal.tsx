'use client'

import { useEffect, useRef, useState } from 'react'

// Adds "is-in" once the element scrolls into view, so CSS can animate it (used on /apps).
// Without JavaScript the "rv-js" class is never added, and with reduced motion the CSS skips the
// animation, so the content is always visible.
export default function Reveal({ className = '', children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [enhanced, setEnhanced] = useState(false)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    setEnhanced(true)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={`${className} ${enhanced ? 'rv-js' : ''} ${shown ? 'is-in' : ''}`}>
      {children}
    </div>
  )
}
