import type { Metadata } from 'next'
import Image from 'next/image'
import SampleForm from '@/components/samples/SampleForm'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Contact' }

export default function Contact() {
  return (
    <>
      <section className={`${s.wrap} ${s.pageHead}`}>
        <p className={s.label}>{'// contact'}</p>
        <h1>Book a free IT assessment</h1>
        <p>A 60-minute review of your network, accounts and backups, with a written report of what to fix first.</p>
      </section>
      <section className={`${s.wrap} ${s.section}`} style={{ paddingTop: 24 }}>
        <div className={s.split}>
          <SampleForm
            className={s.form}
            submit="Request assessment"
            fields={[
              { name: 'name', label: 'name' },
              { name: 'company', label: 'company' },
              { name: 'email', label: 'email', type: 'email' },
              { name: 'users', label: 'number of users', type: 'select', options: ['1–5', '6–15', '16–50', '50+'] },
              { name: 'need', label: 'main concern', type: 'select', options: ['General IT support', 'Security', 'CMMC / NIST 800-171', 'Office move or network'], wide: true },
              { name: 'notes', label: 'details', type: 'textarea' },
            ]}
          />
          <div className={s.splitImg}><Image src="/images/samples/photos/it-3.jpg" alt="" fill sizes="(min-width: 900px) 50vw, 100vw" /></div>
        </div>
      </section>
    </>
  )
}
