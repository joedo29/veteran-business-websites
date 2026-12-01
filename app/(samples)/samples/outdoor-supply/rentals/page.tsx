import type { Metadata } from 'next'
import SampleForm from '@/components/samples/SampleForm'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Rentals' }

const gear = [
  ['Raft, 14 ft', 'Frame, oars, pump and PFDs', '$140', '$750/wk'],
  ['Inflatable kayak', 'Paddle and PFD', '$55', '$300/wk'],
  ['Fly rod & reel kit', '5-weight, lined and ready', '$30', '$150/wk'],
  ['Waders & boots', 'Sizes S–XXL, 7–14', '$25', '$125/wk'],
  ['2-person backpacking tent', 'Under 4 lb', '$20', '$100/wk'],
  ['Bear spray', 'Return it unused for a refund of half', '$12', '—'],
]

export default function Rentals() {
  return (
    <div className={s.wrap}>
      <section className={s.pageHead}>
        <h1>Rentals</h1>
        <p>Pick up at opening, return by close. Reserve rafts at least two days ahead in July and August.</p>
      </section>
      <section className={s.gear}>
        {gear.map(([t, d, day, wk]) => (
          <div key={t} className={s.item}>
            <div><h3>{t}</h3><p>{d}</p></div>
            <b>{day}<small>/day · {wk}</small></b>
          </div>
        ))}
      </section>
      <section style={{ paddingBottom: 56 }}>
        <h2 style={{ fontSize: 40, marginBottom: 16 }}>Reserve gear</h2>
        <SampleForm
          className={s.form}
          submit="Reserve"
          fields={[
            { name: 'name', label: 'Name' },
            { name: 'phone', label: 'Phone', type: 'tel' },
            { name: 'item', label: 'What do you need?', type: 'select', options: gear.map((g) => g[0]) },
            { name: 'date', label: 'Pickup date', type: 'date' },
            { name: 'notes', label: 'Sizes, quantities, questions', type: 'textarea' },
          ]}
        />
      </section>
    </div>
  )
}
