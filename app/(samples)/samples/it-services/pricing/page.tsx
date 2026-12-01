import type { Metadata } from 'next'
import s from '../site.module.css'
import Plans from './Plans'

export const metadata: Metadata = { title: 'Pricing' }

export default function Pricing() {
  return (
    <>
      <section className={`${s.wrap} ${s.pageHead}`}>
        <p className={s.label}>{'// pricing'}</p>
        <h1>One price per user.</h1>
        <p>No hourly billing, no surprise invoices. Five-user minimum. Prices are illustrative for a sample site.</p>
      </section>
      <section className={`${s.wrap} ${s.section}`} style={{ paddingTop: 24 }}>
        <Plans />
      </section>
    </>
  )
}
