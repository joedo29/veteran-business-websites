import type { Metadata } from 'next'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Services & Fees' }

const groups: { title: string; items: [string, string, string][] }[] = [
  {
    title: 'Individual returns',
    items: [
      ['Federal + one state', 'W-2 income, standard or itemized', '$225'],
      ['Each additional state', 'Common for PCS years', '$75'],
      ['Rental property', 'Per property, with depreciation schedule', '$95'],
      ['Investments & crypto', 'Form 8949, up to 100 trades', '$85'],
    ],
  },
  {
    title: 'Small business',
    items: [
      ['Schedule C sole proprietor', 'Includes home office and vehicle', '$450'],
      ['S-corp or partnership return', 'Form 1120-S or 1065', '$950'],
      ['Quarterly estimates', 'Calculated and calendared', '$60/qtr'],
    ],
  },
  {
    title: 'Monthly services',
    items: [
      ['Bookkeeping', 'Up to 150 transactions, reconciled by the 10th', '$300/mo'],
      ['Payroll', 'Up to 10 employees, filings and W-2s', '$95/mo'],
      ['Year-round advisory', 'Unlimited questions by phone or email', '$40/mo'],
    ],
  },
]

export default function Services() {
  return (
    <>
      <section className={`${s.wrap} ${s.pageHead}`}>
        <h1>Services &amp; Fees</h1>
        <p>Flat fees, agreed in writing before we begin. No hourly surprises.</p>
      </section>
      <section className={`${s.wrap} ${s.section}`}>
        <div className={s.cols}>
          {groups.map((g) => (
            <div key={g.title} className={s.schedule}>
              <h2>{g.title}</h2>
              <ul className={s.ledger}>
                {g.items.map(([t, d, p]) => <li key={t}><span>{t}<small>{d}</small></span><b>{p}</b></li>)}
              </ul>
            </div>
          ))}
          <div className={s.schedule}>
            <h2>Discounts</h2>
            <ul className={s.ledger}>
              <li><span>Active duty &amp; veterans<small>Show ID or DD-214</small></span><b>15% off</b></li>
              <li><span>Returning clients<small>Booked before Feb 15</small></span><b>10% off</b></li>
            </ul>
          </div>
        </div>
        <p className={s.note}>Fees shown are starting prices for a sample business and are not real quotes.</p>
      </section>
    </>
  )
}
