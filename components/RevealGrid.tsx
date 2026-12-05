'use client'

import { useEffect, useRef, useState } from 'react'

export type RevealCard = { title: string; body: string }

// Cards that rise in as they scroll into view: the gold top rule draws across, the number fills in,
// and on wide screens neighbours arrive a beat apart. Without JavaScript, or with reduced motion,
// the cards are simply visible.
export default function RevealGrid({ cards, columns = 2 }: { cards: RevealCard[]; columns?: 2 | 3 }) {
  const ref = useRef<HTMLDivElement>(null)
  const [enhanced, setEnhanced] = useState(false)
  const [shown, setShown] = useState<boolean[]>(() => cards.map(() => false))

  useEffect(() => {
    const root = ref.current
    if (!root) return
    setEnhanced(true)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const i = Number((e.target as HTMLElement).dataset.i)
          setShown((s) => (s[i] ? s : s.map((v, j) => (j === i ? true : v))))
          io.unobserve(e.target)
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.2 },
    )
    root.querySelectorAll('[data-i]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={`rg ${columns === 3 ? 'rg-3' : ''} ${enhanced ? 'rg-js' : ''}`}>
      {cards.map((c, i) => (
        <article key={c.title} data-i={i} className={`rg-card ${shown[i] ? 'is-in' : ''}`} style={{ ['--d' as string]: `${(i % columns) * 140}ms` }}>
          <span className="rg-rule" aria-hidden="true" />
          <span className="rg-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <h3>{c.title}</h3>
          <p>{c.body}</p>
        </article>
      ))}
    </div>
  )
}
