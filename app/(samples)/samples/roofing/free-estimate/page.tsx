import type { Metadata } from 'next'
import SampleForm from '@/components/samples/SampleForm'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Free Estimate' }

export default function FreeEstimate() {
  return (
    <>
      <section className={s.pageHead}>
        <div className={s.wrap}>
          <h1>Free estimate</h1>
          <p>Tell us about your roof. A crew lead will call within one business day to schedule an inspection.</p>
        </div>
      </section>
      <section className={s.section}>
        <div className={`${s.wrap} ${s.twoCol}`}>
          <SampleForm
            className={s.form}
            submit="Request my estimate"
            fields={[
              { name: 'name', label: 'Name' },
              { name: 'phone', label: 'Phone', type: 'tel' },
              { name: 'address', label: 'Property address', wide: true },
              { name: 'roof', label: 'Current roof', type: 'select', options: ['Asphalt shingle', 'Metal', 'Tile', 'Not sure'] },
              { name: 'need', label: 'What do you need?', type: 'select', options: ['Storm / hail damage', 'Full replacement', 'Leak repair', 'Inspection', 'Gutters'] },
              { name: 'details', label: 'Anything else we should know?', type: 'textarea' },
            ]}
          />
          <div>
            <h2 className={s.h2}>What <span>happens next</span></h2>
            <ol className={s.next}>
              <li><b>Within 1 business day:</b> we call to schedule your inspection.</li>
              <li><b>Inspection day:</b> about 45 minutes on the roof and in the attic.</li>
              <li><b>Within 48 hours:</b> your written estimate and photo report by email.</li>
            </ol>
          </div>
        </div>
      </section>
    </>
  )
}
