'use client'

import Link from 'next/link'
import { useState } from 'react'
import s from '../site.module.css'

const plans = [
  { name: 'essentials', monthly: 65, desc: 'For offices that need IT handled.', items: ['Help desk, business hours', 'Patching & monitoring', 'Nightly backups', 'Microsoft 365 admin'] },
  { name: 'secure', monthly: 95, desc: 'Most clients choose this.', hot: true, items: ['Everything in Essentials', 'Endpoint detection & response', 'Email security', 'Phishing training', '24/7 emergency line'] },
  { name: 'defense', monthly: 145, desc: 'For DoD subcontractors.', items: ['Everything in Secure', 'NIST 800-171 controls', 'SSP & POA&M upkeep', 'Audit-ready logging', 'CMMC assessment prep'] },
]

export default function Plans() {
  const [annual, setAnnual] = useState(false)
  return (
    <>
      <div className={s.toggle} role="group" aria-label="Billing period">
        <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)}>monthly</button>
        <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)}>annual · save 10%</button>
      </div>
      <div className={s.plans}>
        {plans.map((p) => (
          <div key={p.name} className={`${s.plan} ${p.hot ? s.planHot : ''}`}>
            <h3>{p.name}</h3>
            <b>${annual ? Math.round(p.monthly * 0.9) : p.monthly}<small> /user/mo</small></b>
            <p style={{ color: '#8392a8' }}>{p.desc}</p>
            <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
            <Link href="/samples/it-services/contact" className={p.hot ? s.btn : `${s.btn} ${s.btnGhost}`}>Get started</Link>
          </div>
        ))}
      </div>
    </>
  )
}
