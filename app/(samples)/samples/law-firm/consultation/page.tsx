import type { Metadata } from 'next'
import SampleForm from '@/components/samples/SampleForm'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Consultation' }

export default function Consultation() {
  return (
    <div className={s.inner}>
      <p className={s.eyebrow}>Consultation</p>
      <h1 className={s.big}>Request a consultation</h1>
      <hr className={s.rule} />
      <p className={s.lede}>The first 20 minutes are free. Please do not include confidential details in this form; we will discuss them privately.</p>
      <SampleForm
        className={s.form}
        submit="Send request"
        fields={[
          { name: 'name', label: 'Name' },
          { name: 'phone', label: 'Phone', type: 'tel' },
          { name: 'email', label: 'Email', type: 'email', wide: true },
          { name: 'matter', label: 'Matter', type: 'select', options: ['Will or trust', 'Power of attorney', 'Deployment package', 'Business formation', 'Contract review', 'Other'] },
          { name: 'time', label: 'Preferred time', type: 'select', options: ['Weekday morning', 'Weekday afternoon', 'Evening (Mon–Thu)'] },
          { name: 'note', label: 'Briefly, how can we help?', type: 'textarea' },
        ]}
      />
      <h2 style={{ marginTop: 48, fontSize: 28 }}>What to bring</h2>
      <ol className={s.bring}>
        <li>A list of your accounts, property and insurance policies</li>
        <li>Names of the people you would trust to make decisions for you</li>
        <li>Any existing will, trust or business documents</li>
      </ol>
    </div>
  )
}
