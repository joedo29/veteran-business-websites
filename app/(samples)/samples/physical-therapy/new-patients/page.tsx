import type { Metadata } from 'next'
import SampleForm from '@/components/samples/SampleForm'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'New Patients' }

export default function NewPatients() {
  return (
    <>
      <section className={`${s.wrap} ${s.npHead}`}>
        <p className={s.kicker}>New patients</p>
        <h1>Your first visit</h1>
        <p>Here is what happens, what to bring, and how insurance works. Most new patients are seen within 3 business days.</p>
      </section>

      <section className={`${s.wrap} ${s.section}`}>
        <ol className={s.visit}>
          <li><h3>Evaluation</h3><p>We talk through your injury, your goals and your daily routine, then test strength and range of motion.</p></li>
          <li><h3>Treatment, day one</h3><p>Hands-on work and your first exercises, so you leave with something that helps tonight.</p></li>
          <li><h3>Your plan</h3><p>A written plan with how many visits we expect and what “done” looks like for you.</p></li>
        </ol>
      </section>

      <section className={`${s.wrap} ${s.two}`}>
        <div>
          <h2 className={s.h2}>Insurance we accept</h2>
          <div className={s.ins}>
            {['TRICARE', 'Blue Cross Blue Shield', 'Aetna', 'Cigna', 'UnitedHealthcare', 'Medicare', 'VA Community Care'].map((i) => <span key={i}>{i}</span>)}
          </div>
          <p style={{ marginTop: 14, color: '#4b6b68' }}>Self-pay visits are $95. We verify your benefits before your first appointment.</p>
        </div>
        <div>
          <h2 className={s.h2}>What to bring &amp; wear</h2>
          <ul className={s.wear}>
            <li>Photo ID and insurance card</li>
            <li>Any imaging reports or surgeon notes</li>
            <li>Shorts or loose pants for knee, hip and back visits</li>
            <li>A tank top or loose shirt for shoulder and neck visits</li>
          </ul>
        </div>
      </section>

      <section id="request" className={`${s.wrap} ${s.section}`}>
        <h2 className={s.h2} style={{ textAlign: 'center' }}>Request an appointment</h2>
        <div style={{ maxWidth: 760, margin: '24px auto 0' }}>
          <SampleForm
            className={s.form}
            submit="Request appointment"
            fields={[
              { name: 'name', label: 'Name' },
              { name: 'phone', label: 'Phone', type: 'tel' },
              { name: 'area', label: 'Where does it hurt?', type: 'select', options: ['Neck / upper back', 'Shoulder', 'Lower back', 'Hip', 'Knee', 'Ankle / foot', 'After surgery'] },
              { name: 'insurance', label: 'Insurance', type: 'select', options: ['TRICARE', 'Commercial insurance', 'Medicare', 'VA Community Care', 'Self-pay'] },
              { name: 'time', label: 'Best time of day', type: 'select', options: ['Early morning (6:30–9)', 'Midday', 'Evening (until 7)'], wide: true },
              { name: 'notes', label: 'Anything else?', type: 'textarea' },
            ]}
          />
        </div>
      </section>
    </>
  )
}
