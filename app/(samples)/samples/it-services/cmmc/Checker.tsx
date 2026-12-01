'use client'

import Link from 'next/link'
import { useState } from 'react'
import s from '../site.module.css'

const items = [
  ['AC.L2-3.1.1', 'Only authorized users and devices can access company systems'],
  ['IA.L2-3.5.3', 'Multi-factor authentication is required for all remote and privileged access'],
  ['MP.L2-3.8.3', 'Old drives and media are wiped or destroyed before disposal'],
  ['AU.L2-3.3.1', 'System logs are kept and reviewed'],
  ['CM.L2-3.4.1', 'You keep an inventory of hardware and software'],
  ['IR.L2-3.6.1', 'You have a written incident response plan'],
  ['SC.L2-3.13.11', 'Controlled Unclassified Information is encrypted with FIPS-validated crypto'],
  ['CA.L2-3.12.4', 'You have a current System Security Plan (SSP)'],
]

export default function Checker() {
  const [done, setDone] = useState<boolean[]>(items.map(() => false))
  const count = done.filter(Boolean).length
  const pct = Math.round((count / items.length) * 100)
  const verdict = pct === 100 ? 'Looking strong. Time for a formal gap assessment.' : pct >= 50 ? 'A solid start with gaps to close.' : 'Significant gaps. Most firms start here.'

  return (
    <div className={s.check}>
      <div className={s.items}>
        {items.map(([id, text], i) => (
          <label key={id}>
            <input type="checkbox" checked={done[i]} onChange={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))} />
            <span><small>{id}</small>{text}</span>
          </label>
        ))}
      </div>
      <aside className={s.score} aria-live="polite">
        <p className={s.label}>{'// quick score'}</p>
        <b>{count}/{items.length}</b>
        <div className={s.bar}><i style={{ width: `${pct}%` }} /></div>
        <p>{verdict}</p>
        <p style={{ color: '#8392a8', fontSize: 14, marginTop: 12 }}>A sample of 8 of the 110 NIST SP 800-171 controls. This is not an assessment.</p>
        <p style={{ marginTop: 20 }}><Link href="/samples/it-services/contact" className={s.btn}>Book a gap assessment</Link></p>
      </aside>
    </div>
  )
}
