'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { AppShot } from '@/lib/apps'

// Swipeable row of app screenshots on /apps.
// Mouse: a screen grows and gets its shadow on hover, and arrow buttons scroll the row.
// Touch: the screen nearest the middle of the row grows and gets its shadow as you swipe.
// Without JavaScript the row still scrolls; with reduced motion the CSS drops the scaling.
export default function ScreenRail({ shots, name }: { shots: AppShot[]; name: string }) {
  const rail = useRef<HTMLUListElement>(null)
  const [focus, setFocus] = useState(-1)
  const [ends, setEnds] = useState({ start: true, end: false })

  useEffect(() => {
    const el = rail.current
    if (!el) return
    const touch = window.matchMedia('(hover: none)')
    let raf = 0
    const update = () => {
      raf = 0
      setEnds({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
      if (!touch.matches) return setFocus(-1)
      const mid = el.getBoundingClientRect().left + el.clientWidth / 2
      let best = -1
      let bestDist = Infinity
      Array.from(el.children).forEach((li, i) => {
        const r = li.getBoundingClientRect()
        const d = Math.abs(r.left + r.width / 2 - mid)
        if (d < bestDist) { bestDist = d; best = i }
      })
      setFocus(best)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    el.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    touch.addEventListener('change', onScroll)
    return () => {
      el.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      touch.removeEventListener('change', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const page = (dir: 1 | -1) => {
    const el = rail.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: 'smooth' })
  }

  return (
    <div className="apx-rail-wrap">
      <div className="container apx-rail-head">
        <h3 className="apx-rail-label">More screens</h3>
        <div className="apx-rail-btns" hidden={ends.start && ends.end}>
          <button type="button" onClick={() => page(-1)} disabled={ends.start} aria-label={`Previous ${name} screens`}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" onClick={() => page(1)} disabled={ends.end} aria-label={`Next ${name} screens`}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>
      <ul ref={rail} className="apx-rail" aria-label={`More ${name} screenshots`}>
        {shots.map((s, i) => (
          <li key={s.src} className={i === focus ? 'is-focus' : undefined}>
            <Image src={s.src} alt={s.alt} width={s.w} height={s.h} sizes="(min-width: 900px) 240px, 52vw" />
          </li>
        ))}
      </ul>
    </div>
  )
}
