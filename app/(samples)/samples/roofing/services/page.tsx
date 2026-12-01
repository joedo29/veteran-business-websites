import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Services' }

const rows = [
  {
    id: 'replacement', title: 'Roof replacement', img: '/images/samples/photos/roofing-hero.jpg',
    body: 'Full tear-off down to the deck, rotten decking replaced, new underlayment, flashing and ventilation.',
    list: ['Asphalt architectural shingles', 'Standing-seam metal', 'Concrete and clay tile', 'Manufacturer-registered warranties'],
  },
  {
    id: 'inspections', title: 'Inspections', img: '/images/samples/photos/roofing-2.jpg',
    body: 'A slope-by-slope photo report you can hand to a buyer, a seller or an insurance adjuster.',
    list: ['Same-day photo report', 'Attic ventilation check', 'Pre-sale and pre-purchase inspections'],
  },
  {
    id: 'gutters', title: 'Seamless gutters', img: '/images/samples/photos/contractor-6.jpg',
    body: 'Gutters formed on site to the exact length of your roofline, sized for Texas downpours.',
    list: ['5″ and 6″ aluminum', 'Oversized downspouts', 'Leaf guards'],
  },
]

export default function RoofingServices() {
  return (
    <>
      <section className={s.pageHead}>
        <div className={s.wrap}>
          <h1>Services</h1>
          <p>Every job starts with the same free inspection and a written, line-item estimate.</p>
        </div>
      </section>
      <section className={s.wrap}>
        {rows.map((r) => (
          <article key={r.id} id={r.id} className={s.row}>
            <div className={s.rowImg}><Image src={r.img} alt="" fill sizes="(min-width: 900px) 50vw, 100vw" /></div>
            <div>
              <h2>{r.title}</h2>
              <p>{r.body}</p>
              <ul>{r.list.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
          </article>
        ))}
      </section>
      <section className={s.section}>
        <div className={s.wrap}>
          <h2 className={s.h2}>Compare <span>materials</span></h2>
          <div className={s.tableWrap}>
            <table className={s.table}>
              <thead><tr><th>Material</th><th>Typical lifespan</th><th>Good for</th></tr></thead>
              <tbody>
                <tr><td>Architectural shingle</td><td>25–30 years</td><td>Most homes, best value</td></tr>
                <tr><td>Standing-seam metal</td><td>40–70 years</td><td>Hail-prone areas, reflects heat</td></tr>
                <tr><td>Concrete / clay tile</td><td>50+ years</td><td>Spanish and Mediterranean styles</td></tr>
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 28 }}><Link href="/samples/roofing/free-estimate" className={s.btn}>Get a free estimate</Link></p>
        </div>
      </section>
    </>
  )
}
