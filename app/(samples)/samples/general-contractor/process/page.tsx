import type { Metadata } from 'next'
import Link from 'next/link'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Process' }

const phases = [
  ['Walk-through', 'Week 0', 'We visit, measure and listen. You get a rough budget range before we leave.'],
  ['Design & proposal', 'Weeks 1–3', 'Drawings, selections and a fixed-price proposal with a week-by-week schedule.'],
  ['Permits', 'Weeks 3–5', 'We pull every permit and order long-lead items like cabinets and windows.'],
  ['Build', 'Weeks 5+', 'Dust barriers up and floors covered every day. Written update every Friday.'],
  ['Inspections', 'Throughout', 'We schedule and attend every county inspection.'],
  ['Punch list & handoff', 'Final week', 'We walk it together, fix every item, and hand you the warranty binder.'],
]

export default function Process() {
  return (
    <>
      <section className={`${s.pad} ${s.title}`}>
        <small>03 / Process</small>
        <h1>How a project runs</h1>
      </section>
      <section className={`${s.pad} ${s.section}`}>
        <ol className={s.phases}>
          {phases.map(([t, w, b], i) => (
            <li key={t}>
              <b>{String(i + 1).padStart(2, '0')}</b>
              <div><h2>{t}</h2><em>{w}</em></div>
              <p>{b}</p>
            </li>
          ))}
        </ol>
        <p style={{ marginTop: 40 }}><Link href="/samples/general-contractor/contact" className={s.arrowLink}>Start with a walk-through →</Link></p>
      </section>
    </>
  )
}
