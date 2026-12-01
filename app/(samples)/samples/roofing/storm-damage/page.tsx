import type { Metadata } from 'next'
import Link from 'next/link'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Storm Damage' }

const steps = [
  ['Call the storm line', 'We answer (210) 555-0141 around the clock and tarp active leaks the same day.'],
  ['Free damage inspection', 'A crew lead photographs every slope, vent and gutter and marks hail hits with chalk.'],
  ['File your claim', 'You call your insurer. We send you the photo report to attach to the claim.'],
  ['Meet the adjuster', 'We meet your adjuster on the roof so nothing gets missed.'],
  ['Repair or replace', 'Once the claim is approved, we schedule the work. You pay your deductible, nothing more.'],
]

export default function StormDamage() {
  return (
    <>
      <section className={s.pageHead}>
        <div className={s.wrap}>
          <h1>Storm damage</h1>
          <p>Hail and wind damage is often invisible from the ground. Here is how an insurance claim works with us, start to finish.</p>
        </div>
      </section>
      <section className={s.section}>
        <div className={`${s.wrap} ${s.twoCol}`}>
          <div>
            <h2 className={s.h2}>The claim <span>process</span></h2>
            <ol className={s.timeline}>
              {steps.map(([t, b]) => <li key={t}><h3>{t}</h3><p>{b}</p></li>)}
            </ol>
          </div>
          <aside className={s.checklist}>
            <h2>First 24 hours</h2>
            <ol>
              <li>Stay off the roof.</li>
              <li>Photograph damage you can see from the ground, inside ceilings and in the attic.</li>
              <li>Put buckets under drips and move valuables.</li>
              <li>Write down the date and time of the storm.</li>
              <li>Call us for an emergency tarp before the next rain.</li>
            </ol>
            <p style={{ marginTop: 22 }}><a href="tel:+12105550141" className={s.btn}>Call 24/7</a></p>
          </aside>
        </div>
      </section>
      <section className={s.stormBand}>
        <div className={s.wrap}>
          <h2>Not sure if you have damage?</h2>
          <Link href="/samples/roofing/free-estimate" className={`${s.btn} ${s.btnDark}`}>Book a free inspection</Link>
        </div>
      </section>
    </>
  )
}
