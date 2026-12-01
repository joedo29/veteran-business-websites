import type { Metadata } from 'next'
import Link from 'next/link'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Military Taxes' }

const qa = [
  ['Which state do I file in after a PCS move?', 'Usually your state of legal residence (domicile), not the state where you are stationed. The Servicemembers Civil Relief Act lets you keep your home-state residency for military pay while on orders elsewhere. Spouses can often elect the same state under the Military Spouses Residency Relief Act.'],
  ['Is combat zone pay taxable?', 'Pay earned while serving in a designated combat zone is excluded from federal income. For enlisted members the exclusion covers all of that pay. For officers it is capped at the highest enlisted pay plus imminent danger pay.'],
  ['Can I still deduct moving expenses?', 'For most people the moving deduction is suspended, but active-duty members moving under permanent change of station orders can still deduct qualifying unreimbursed moving costs.'],
  ['I was deployed in April. Did I miss the deadline?', 'Service in a combat zone extends your filing and payment deadlines, generally for 180 days after you leave the zone plus the days that were left in the filing season when you entered it.'],
  ['Do I need to file in the state where my spouse works?', 'It depends on your residency elections and that state\'s rules. Bring both of your Leave and Earnings Statements and last year\'s returns and we will sort it out.'],
]

export default function Military() {
  return (
    <>
      <section className={`${s.wrap} ${s.pageHead}`}>
        <h1>Military Taxes</h1>
        <p>Plain answers to the questions we hear most from Hampton Roads service members and spouses.</p>
      </section>
      <section className={`${s.wrap} ${s.section}`}>
        <nav className={s.toc} aria-label="Questions">
          {qa.map(([q], i) => <a key={q} href={`#q${i}`}>{q}</a>)}
        </nav>
        <div className={s.qa}>
          {qa.map(([q, a], i) => (
            <details key={q} id={`q${i}`} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
        <p className={s.note}>General information for a sample site, not tax advice for your situation.</p>
        <p style={{ marginTop: 28 }}><Link href="/samples/tax-accounting/contact" className={s.btn}>Book a military return</Link></p>
      </section>
    </>
  )
}
