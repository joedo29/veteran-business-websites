import type { Metadata } from 'next'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Questions' }

const faqs = [
  ['Do I need a trust, or is a will enough?', 'A will is enough for many families. A trust helps avoid probate, which in Florida can take months. We walk through both at the first meeting and recommend the simpler option when it fits.'],
  ['What does the first consultation cost?', 'The first 20 minutes are free, by phone or in person.'],
  ['Can we sign documents in the evening?', 'Yes. Signings are available Monday through Thursday until 7 pm.'],
  ['I am deploying in two weeks. Can you help?', 'Yes. The deployment package is signed within five business days.'],
  ['Do you handle lawsuits?', 'No. The firm focuses on planning and transactions. We refer litigation to trusted colleagues.'],
]

export default function Faq() {
  return (
    <div className={s.inner}>
      <p className={s.eyebrow}>Questions</p>
      <h1 className={s.big}>Before you call</h1>
      <hr className={s.rule} />
      <div className={s.faq}>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
