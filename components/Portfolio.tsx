'use client'

import Image from 'next/image'
import { useState } from 'react'
import { categories, portfolio, type Category } from '@/lib/portfolio'

const filters = ['All', ...categories] as const
type Filter = 'All' | Category

export default function Portfolio() {
  const [active, setActive] = useState<Filter>('All')
  const shown = active === 'All' ? portfolio : portfolio.filter((p) => p.category === active)
  const count = (f: Filter) => (f === 'All' ? portfolio.length : portfolio.filter((p) => p.category === f).length)

  return (
    <>
      <div className="filters" role="group" aria-label="Filter sites by category">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={active === f} onClick={() => setActive(f)}>
            {f} <span>{count(f)}</span>
          </button>
        ))}
      </div>
      <p className="filter-status" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? 'site' : 'sites'}
        {active !== 'All' && <> in {active}</>}
      </p>
      <div className="work-grid">
        {shown.map((p) => (
          <a key={p.name} href={p.href} target="_blank" rel="noopener" className="work-card">
            <div className="browser" aria-hidden="true">
              <div className="browser-bar">
                <span className="browser-dots"><i /><i /><i /></span>
                <span className="browser-url">{p.domain}</span>
              </div>
              <div className="browser-shot">
                <Image src={p.image} alt="" width={1200} height={750} sizes="(min-width: 960px) 340px, (min-width: 680px) 45vw, 92vw" />
              </div>
            </div>
            <div className="work-body">
              <p className="work-type">{p.category}</p>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              {p.pages && (
                <p className="work-pages">
                  <b>{p.pages.length === 1 ? 'Single page' : `${p.pages.length} pages`}</b>
                  {p.pages.length > 1 && <> · {p.pages.join(' · ')}</>}
                </p>
              )}
              <span className="work-link">Visit site ↗<span className="sr-only"> (opens in a new tab)</span></span>
            </div>
          </a>
        ))}
      </div>
    </>
  )
}
