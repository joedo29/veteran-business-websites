import type { Metadata } from 'next'
import SampleForm from '@/components/samples/SampleForm'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Contact' }

export default function Contact() {
  return (
    <>
      <section className={`${s.pad} ${s.title}`}>
        <small>05 / Contact</small>
        <h1>Start a project</h1>
      </section>
      <section className={`${s.pad} ${s.contactGrid}`}>
        <dl>
          <dt>Call</dt><dd><a href="tel:+19105550162">(910) 555-0162</a></dd>
          <dt>Office</dt><dd>212 Hay Street, Fayetteville</dd>
          <dt>Hours</dt><dd>Mon–Fri, 8 am – 5 pm</dd>
          <dt>Serving</dt><dd>Fayetteville, Hope Mills, Spring Lake, Raeford and Fort Bragg families</dd>
        </dl>
        <SampleForm
          className={s.form}
          submit="Request a walk-through"
          fields={[
            { name: 'name', label: 'Name' },
            { name: 'phone', label: 'Phone', type: 'tel' },
            { name: 'type', label: 'Project type', type: 'select', options: ['Kitchen', 'Bathroom', 'Addition', 'Deck / porch', 'New home'] },
            { name: 'budget', label: 'Budget range', type: 'select', options: ['Under $25k', '$25k – $75k', '$75k – $150k', '$150k+'] },
            { name: 'details', label: 'Tell us about the project', type: 'textarea' },
          ]}
        />
      </section>
    </>
  )
}
