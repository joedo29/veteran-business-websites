import type { Metadata } from 'next'
import Link from 'next/link'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Business Law' }

const items = [
  ['Formation', 'Florida LLC or corporation, registered agent setup, EIN and initial resolutions.'],
  ['Operating agreements', 'Who owns what, who decides what, and what happens when a partner leaves.'],
  ['Customer contracts', 'Service agreements and terms that get you paid and limit your liability.'],
  ['Vendor & lease review', 'A plain-English summary of what you are signing, with suggested changes.'],
  ['Buyouts & exits', 'Partner buyouts, asset sales and closing a business cleanly.'],
  ['Government contracting', 'Teaming agreements and subcontracts for veteran-owned and SDVOSB firms.'],
]

export default function BusinessLaw() {
  return (
    <div className={s.inner}>
      <p className={s.eyebrow}>Practice area II.</p>
      <h1 className={s.big}>Business law</h1>
      <hr className={s.rule} />
      <p className={s.lede}>Outside counsel for small businesses that do not need a full-time lawyer but do need one who returns calls the same day.</p>
      <dl className={s.dl}>
        {items.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
      </dl>
      <Link href="/samples/law-firm/consultation" className={s.cta}>Discuss your business</Link>
    </div>
  )
}
