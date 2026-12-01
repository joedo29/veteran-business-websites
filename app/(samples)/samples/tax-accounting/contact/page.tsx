import type { Metadata } from 'next'
import SampleForm from '@/components/samples/SampleForm'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Contact' }

export default function Contact() {
  return (
    <>
      <section className={`${s.wrap} ${s.pageHead}`}>
        <h1>Book a consultation</h1>
        <p>Thirty minutes, in the office or by video, at no cost. We will tell you exactly what to bring.</p>
      </section>
      <section className={`${s.wrap} ${s.contact}`}>
        <SampleForm
          className={s.form}
          submit="Request an appointment"
          fields={[
            { name: 'name', label: 'Full name' },
            { name: 'email', label: 'Email', type: 'email' },
            { name: 'phone', label: 'Phone', type: 'tel' },
            { name: 'need', label: 'I need help with', type: 'select', options: ['Individual return', 'Military / multi-state return', 'Business return', 'Bookkeeping', 'Payroll', 'IRS letter'] },
            { name: 'format', label: 'Meeting preference', type: 'select', options: ['In the office', 'Video call', 'Phone'] },
            { name: 'notes', label: 'Anything we should know', type: 'textarea' },
          ]}
        />
        <div>
          <h2 className={s.h2}>Office hours</h2>
          <table className={s.hours}>
            <tbody>
              <tr><td>Monday – Friday</td><td>9:00 – 5:00</td></tr>
              <tr><td>Jan 15 – Apr 15</td><td>Mon – Sat, 8:00 – 7:00</td></tr>
              <tr><td>Sunday</td><td>Closed</td></tr>
            </tbody>
          </table>
          <p style={{ marginTop: 22 }}>410 Granby Street, Suite 3<br />Norfolk, Virginia<br /><a href="tel:+17575550127" style={{ color: '#2E4A3F' }}>(757) 555-0127</a></p>
          <p className={s.note}>Documents are exchanged through an encrypted client portal. Please do not email Social Security numbers.</p>
        </div>
      </section>
    </>
  )
}
