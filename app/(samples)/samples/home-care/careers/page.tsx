import type { Metadata } from 'next'
import Image from 'next/image'
import SampleForm from '@/components/samples/SampleForm'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Careers' }

export default function Careers() {
  return (
    <>
      <section className={`${s.wrap} ${s.pageHead}`}>
        <h1>Become a caregiver</h1>
        <p>We are hiring caregivers in Clarksville, Oak Grove and Fort Campbell. Military spouses are welcome, and schedules work around PCS moves and deployments.</p>
      </section>
      <section className={`${s.wrap} ${s.section}`} style={{ paddingTop: 16 }}>
        <div className={s.owner} style={{ marginBottom: 40 }}>
          <div className={s.ownerImg}><Image src="/images/samples/photos/homecare-3.jpg" alt="" fill sizes="(min-width: 860px) 45vw, 100vw" /></div>
          <div className={s.perks}>
            <div><b>$17–$20/hr</b>plus mileage</div>
            <div><b>You pick</b>your weekly hours</div>
            <div><b>Paid training</b>before your first visit</div>
            <div><b>Same clients</b>no random daily assignments</div>
          </div>
        </div>
        <h2 className={s.h2}>Apply in two minutes</h2>
        <SampleForm
          className={s.form}
          submit="Send application"
          fields={[
            { name: 'name', label: 'Name' },
            { name: 'phone', label: 'Phone', type: 'tel' },
            { name: 'experience', label: 'Caregiving experience', type: 'select', options: ['None yet, ready to learn', 'Family caregiver', 'Less than 2 years professional', '2+ years professional', 'CNA certified'] },
            { name: 'hours', label: 'Hours you want', type: 'select', options: ['Under 15 a week', '15–30 a week', 'Full time', 'Weekends only'] },
            { name: 'about', label: 'Tell us a little about yourself', type: 'textarea' },
          ]}
        />
      </section>
    </>
  )
}
