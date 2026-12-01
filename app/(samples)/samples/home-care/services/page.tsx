import type { Metadata } from 'next'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Our Care' }

const levels = [
  { t: 'Companion care', rate: '$29/hr', min: '4-hour minimum per week', items: ['Conversation and company', 'Meal preparation', 'Light housekeeping and laundry', 'Errands and grocery runs'] },
  { t: 'Personal care', rate: '$32/hr', min: '3-hour visits', items: ['Everything in companion care', 'Help with bathing and dressing', 'Safe transfers and walking', 'Medication reminders'] },
  { t: 'Respite care', rate: '$34/hr', min: '4-hour or overnight blocks', items: ['A break for family caregivers', 'Overnight stays', 'Short-term care after a hospital stay'] },
]

export default function Services() {
  return (
    <>
      <section className={`${s.wrap} ${s.pageHead}`}>
        <h1>Our care</h1>
        <p>Every plan starts with a free care visit in your parent&apos;s home. We match them with one or two regular caregivers and send your family a short note after every visit.</p>
      </section>
      <section className={`${s.wrap} ${s.section}`} style={{ paddingTop: 16 }}>
        <div className={s.levels}>
          {levels.map((l) => (
            <div key={l.t} className={s.level}>
              <h2>{l.t}</h2>
              <b>{l.rate}</b>
              <p style={{ color: '#6d5560', fontSize: 16 }}>{l.min}</p>
              <ul>{l.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 22, fontSize: 15, color: '#6d5560' }}>Rates are illustrative for a sample site. Homefront provides non-medical care and does not provide nursing services.</p>
      </section>
    </>
  )
}
