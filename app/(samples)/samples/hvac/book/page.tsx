import type { Metadata } from 'next'
import SampleForm from '@/components/samples/SampleForm'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Book Service' }

const services = ['No heat', 'No cooling', 'Tune-up', 'Heat pump estimate', 'Strange noise or smell', 'Something else']
const slots = ['Today 1–4 pm', 'Tomorrow 8–11 am', 'Tomorrow 12–3 pm', 'Thu 8–11 am', 'Thu 12–3 pm', 'Fri 8–11 am']

export default function Book() {
  return (
    <>
      <section className={`${s.wrap} ${s.pageTop}`}>
        <h1>Book service</h1>
        <p>Three quick steps. We confirm your window by text within 15 minutes during business hours.</p>
      </section>
      <section className={`${s.wrap} ${s.section}`} style={{ paddingTop: 16 }}>
        <div className={s.steps}>
          <div className={s.stepBox}>
            <h2><span>1</span>What&apos;s going on?</h2>
            <fieldset className={s.options}>
              <legend style={{ position: 'absolute', left: -9999 }}>Service</legend>
              {services.map((o, i) => (
                <label key={o}><input type="radio" name="service" defaultChecked={i === 0} /> {o}</label>
              ))}
            </fieldset>
          </div>
          <div className={s.stepBox}>
            <h2><span>2</span>Pick an arrival window</h2>
            <fieldset className={s.slots}>
              <legend style={{ position: 'absolute', left: -9999 }}>Arrival window</legend>
              {slots.map((o, i) => (
                <label key={o}><input type="radio" name="slot" defaultChecked={i === 0} />{o}</label>
              ))}
            </fieldset>
          </div>
          <div className={s.stepBox}>
            <h2><span>3</span>Your details</h2>
            <SampleForm
              className={s.form}
              submit="Confirm booking"
              fields={[
                { name: 'name', label: 'Name' },
                { name: 'phone', label: 'Mobile (for text updates)', type: 'tel' },
                { name: 'address', label: 'Service address', wide: true },
                { name: 'notes', label: 'Anything the tech should know?', type: 'textarea' },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  )
}
