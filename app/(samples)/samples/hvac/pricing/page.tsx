import type { Metadata } from 'next'
import Link from 'next/link'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Pricing' }

const prices = [
  ['Diagnostic visit', 'Waived if you approve the repair', '$89'],
  ['Furnace tune-up', '21-point safety and efficiency check', '$129'],
  ['AC tune-up', 'Coil clean, refrigerant check', '$129'],
  ['Capacitor replacement', 'Parts and labor', '$195'],
  ['Thermostat install', 'Smart thermostat, you supply or we do', '$165'],
  ['Ductless head add-on', 'Per additional room, quoted on site', 'Quote'],
]

const rows: [string, boolean, boolean][] = [
  ['Two tune-ups a year', false, true],
  ['Priority scheduling', false, true],
  ['No overtime or weekend fees', false, true],
  ['15% off repairs', false, true],
  ['Flat-rate pricing', true, true],
]

export default function Pricing() {
  return (
    <>
      <section className={`${s.wrap} ${s.pageTop}`}>
        <h1>Flat-rate pricing</h1>
        <p>You see the price before we start. These are our most common jobs. Everything else gets a written quote on the first visit.</p>
      </section>
      <section className={s.wrap}>
        <div className={s.prices}>
          {prices.map(([t, d, p]) => (
            <div key={t} className={s.price}><span>{t}<small>{d}</small></span><b>{p}</b></div>
          ))}
        </div>
      </section>
      <section className={`${s.wrap} ${s.section}`}>
        <h2 className={s.h2}>Pay-as-you-go vs. Northstar Club</h2>
        <div className={s.scroll}>
          <table className={s.compare}>
            <thead><tr><th>Included</th><th>Pay as you go</th><th>Club · $16/mo</th></tr></thead>
            <tbody>
              {rows.map(([t, a, b]) => (
                <tr key={t}><td>{t}</td><td className={a ? s.yes : s.no}>{a ? '✓' : '—'}</td><td className={b ? s.yes : s.no}>{b ? '✓' : '—'}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ marginTop: 28, textAlign: 'center' }}><Link href="/samples/hvac/book" className={`${s.pill} ${s.pillRed}`}>Book a visit</Link></p>
      </section>
    </>
  )
}
