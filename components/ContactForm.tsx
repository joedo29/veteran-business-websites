'use client'

import { FormEvent, useEffect, useRef, useState } from 'react'
import { site } from '@/lib/site'

// Contact form styled as a military "request for service" document: stamped header strip,
// numbered sections, dog-tag radio chips instead of dropdowns, and a rubber stamp on success.
// Field names match app/api/contact/route.ts, so the email you receive is unchanged.

const connections = ['Veteran', 'Active duty / Guard / Reserve', 'Military spouse', 'Other']
const needs = ["A new website (I don't have one)", 'Replace my current website', 'Refresh my current website', 'Not sure yet']

const icons = {
  user: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" />,
  store: <path d="M4 10v10h16V10M3 10l2-6h14l2 6M9 20v-6h6v6M3 10h18" />,
  mail: <path d="M3 6h18v12H3zM3 7l9 7 9-7" />,
  phone: <path d="M6 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z" />,
}

function Field({ label, icon, ...input }: { label: string; icon: keyof typeof icons } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="rf-field">
      <span className="rf-label">{label}</span>
      <span className="rf-input">
        <svg viewBox="0 0 24 24" aria-hidden="true">{icons[icon]}</svg>
        <input {...input} />
      </span>
    </label>
  )
}

function Chips({ name, legend, options }: { name: string; legend: string; options: string[] }) {
  return (
    <fieldset className="rf-chips">
      <legend className="rf-label">{legend}</legend>
      <div className="rf-chip-row">
        {options.map((o) => (
          <label key={o} className="rf-chip">
            <input type="radio" name={name} value={o} />
            <span className="rf-chip-tag">
              <i aria-hidden="true" />
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Header() {
  return (
    <div className="rf-head" aria-hidden="true">
      <span className="rf-hole" />
      <span className="rf-title">Request for Service</span>
    </div>
  )
}

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const [error, setError] = useState('')
  const done = useRef<HTMLDivElement>(null)

  // The success card is much shorter than the form: bring it into view so the stamp is seen.
  useEffect(() => {
    if (status === 'ok') done.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [status])

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error ?? 'Something went wrong.')
      form.reset()
      setStatus('ok')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
      setStatus('error')
    }
  }

  if (status === 'ok') {
    return (
      <div className="rf" ref={done}>
        <Header />
        <div className="rf-done" role="status">
          <div className="rf-stamp" aria-hidden="true">
            <span>Request</span>
            <span>Received</span>
          </div>
          <h2>Thank you. Your request is in.</h2>
          <p>I&apos;ll reply within 2 business days. Want to skip the wait? Pick a time for your 20-minute briefing call now.</p>
          <a href={site.bookingUrl} className="btn btn-gold rf-book" target="_blank" rel="noopener">
            Book My Briefing Call
          </a>
        </div>
      </div>
    )
  }

  return (
    <form className="rf" onSubmit={onSubmit}>
      <Header />
      <div className="rf-body">
        <fieldset className="rf-section">
          <legend><span>01</span> Your details</legend>
          <div className="rf-grid">
            <Field label="Your name" icon="user" name="name" required autoComplete="name" />
            <Field label="Business name" icon="store" name="business" required autoComplete="organization" />
            <Field label="Email" icon="mail" name="email" type="email" required autoComplete="email" />
            <Field label="Phone (optional)" icon="phone" name="phone" type="tel" autoComplete="tel" />
          </div>
        </fieldset>

        <fieldset className="rf-section">
          <legend><span>02</span> Your business</legend>
          <Chips name="connection" legend="Military connection" options={connections} />
          <Chips name="need" legend="What do you need?" options={needs} />
        </fieldset>

        <fieldset className="rf-section">
          <legend><span>03</span> The mission</legend>
          <label className="rf-field">
            <span className="rf-label">What does your business do?</span>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="What you sell, where you operate, and what you want customers to do on your site."
            />
          </label>
        </fieldset>

        <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        {status === 'error' && <p className="msg-err" role="alert">{error}</p>}

        <div className="rf-submit">
          <button className="btn btn-gold btn-block" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send My Request'}
            {status !== 'sending' && <span className="rf-arrow" aria-hidden="true">→</span>}
          </button>
          <p className="rf-note">★ Reply within 2 business days ★</p>
        </div>
      </div>
    </form>
  )
}
