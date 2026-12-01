'use client'

import { useState } from 'react'
import s from './site.module.css'

// Lets visitors enlarge the text. Children of aging parents often read on behalf of them.
export default function TextSize({ banner, children }: { banner: React.ReactNode; children: React.ReactNode }) {
  const [big, setBig] = useState(false)
  return (
    <div className={s.site} data-big={big ? 'true' : undefined}>
      {banner}
      <div className={s.sizer}>
        <span>Text size</span>
        <button type="button" aria-pressed={!big} onClick={() => setBig(false)}>A</button>
        <button type="button" aria-pressed={big} onClick={() => setBig(true)} style={{ fontSize: 20 }}>A+</button>
      </div>
      {children}
    </div>
  )
}
