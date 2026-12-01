import type { Metadata } from 'next'
import Image from 'next/image'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Projects' }

const cats = [
  {
    name: 'Kitchens', imgs: ['/images/samples/photos/contractor-hero.jpg', '/images/samples/photos/contractor-4.jpg'],
    body: 'Layout changes, custom cabinets, quartz and granite counters, and lighting plans.',
    facts: [['Typical length', '6–9 weeks'], ['Recent', 'Haymount, 2025'], ['Includes', 'Permits, electrical, plumbing']],
  },
  {
    name: 'Additions', imgs: ['/images/samples/photos/contractor-3.jpg', '/images/samples/photos/contractor-2.jpg'],
    body: 'Bedrooms, sunrooms and garages tied into your existing roofline and HVAC.',
    facts: [['Typical length', '10–16 weeks'], ['Recent', 'Raeford, 2025'], ['Includes', 'Engineering, inspections']],
  },
  {
    name: 'New homes', imgs: ['/images/samples/photos/contractor-5.jpg', '/images/samples/photos/contractor-6.jpg'],
    body: 'A small number of custom homes each year on your lot, from foundation to keys.',
    facts: [['Typical length', '5–7 months'], ['Recent', 'Hope Mills, 2024'], ['Includes', 'Site work to final']],
  },
]

export default function Projects() {
  return (
    <>
      <section className={`${s.pad} ${s.title}`}>
        <small>02 / Projects</small>
        <h1>Recent work</h1>
      </section>
      <div className={s.pad}>
        {cats.map((c) => (
          <section key={c.name} className={s.cat}>
            <div>
              <h2>{c.name}</h2>
              <p>{c.body}</p>
              <dl>{c.facts.flatMap(([k, v]) => [<dt key={`t-${k}`}>{k}</dt>, <dd key={`d-${k}`}>{v}</dd>])}</dl>
            </div>
            <div className={s.catImgs}>
              {c.imgs.map((src) => <div key={src}><Image src={src} alt="" fill sizes="(min-width: 900px) 40vw, 60vw" /></div>)}
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
