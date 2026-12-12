import type { Metadata } from 'next'
import { site } from '@/lib/site'

export const metadata: Metadata = { title: 'Privacy Policy', alternates: { canonical: '/privacy' } }

export default function Privacy() {
  return (
    <section className="section">
      <div className="container container-narrow prose">
        <h1 className="display">Privacy Policy</h1>
        <p>
          This site collects only what you choose to send through the contact form: your name, business name, email, phone number
          and message. That information is emailed to {site.owner} so he can reply to you. It is not sold or shared.
        </p>
        <p>The site uses Vercel Analytics to count page views. It does not use cookies or track you across other websites.</p>
        <p>To ask for your information to be deleted, send a request through the contact form.</p>
      </div>
    </section>
  )
}
