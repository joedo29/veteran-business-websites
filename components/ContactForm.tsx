'use client'

import { FormEvent, useState } from 'react'

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const [error, setError] = useState('')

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
      <div className="msg-ok" role="status">
        <strong>Request received.</strong> I&apos;ll reply within 2 business days to set up your briefing call.
      </div>
    )
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form-row">
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Business name<input name="business" required autoComplete="organization" /></label>
      </div>
      <div className="form-row">
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
        <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" /></label>
      </div>
      <div className="form-row">
        <label>
          Military connection
          <select name="connection" defaultValue="">
            <option value="" disabled>Select one</option>
            <option>Veteran</option>
            <option>Active duty / Guard / Reserve</option>
            <option>Military spouse</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Current website
          <select name="current" defaultValue="">
            <option value="" disabled>Select one</option>
            <option>I don&apos;t have one</option>
            <option>I have one I want replaced</option>
            <option>Not sure</option>
          </select>
        </label>
      </div>
      <label>
        What does your business do?
        <textarea name="message" required rows={5} placeholder="What you sell, where you operate, and what you want customers to do on your site." />
      </label>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {status === 'error' && <p className="msg-err" role="alert">{error}</p>}
      <button className="btn btn-gold btn-block" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send My Request'}
      </button>
    </form>
  )
}
