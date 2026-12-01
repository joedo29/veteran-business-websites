import type { Metadata } from 'next'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Paying for Care' }

const ways = [
  ['VA benefits for veterans', 'Veterans', 'Eligible veterans may qualify for the VA Homemaker and Home Health Aide program through their VA care team, or for the Aid and Attendance pension benefit, which can help pay for in-home help. We help families gather the paperwork and talk to the VA.'],
  ['Long-term care insurance', 'Policyholders', 'Most long-term care policies cover in-home care once a doctor documents help is needed with daily activities. We send the care notes and invoices your insurer asks for.'],
  ['TennCare CHOICES', 'Medicaid', 'Tennessee’s Medicaid long-term care program can cover home care for seniors who qualify medically and financially. We can explain the application steps.'],
  ['Private pay', 'Everyone', 'Pay by the hour with no long-term contract. Invoices are sent every two weeks.'],
]

export default function Paying() {
  return (
    <>
      <section className={`${s.wrap} ${s.pageHead}`}>
        <h1>Paying for care</h1>
        <p>Many Clarksville families combine more than one of these. Call and we will help you figure out what applies to your parent.</p>
      </section>
      <section className={`${s.wrap} ${s.section}`} style={{ paddingTop: 16 }}>
        <div className={s.pay}>
          {ways.map(([t, who, body], i) => (
            <details key={t} open={i === 0}>
              <summary>{t}<span>{who}</span></summary>
              <p>{body}</p>
            </details>
          ))}
        </div>
        <p style={{ marginTop: 28 }}><a href="tel:+19315550186" className={s.btn}>Call (931) 555-0186</a></p>
      </section>
    </>
  )
}
