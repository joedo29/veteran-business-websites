'use client'

import Link from 'next/link'
import { FormEvent, useState } from 'react'

// The form on a sample site does not send anything. Submitting it explains that the
// business is fictional and points to the real request form.
export default function SampleForm({ cta }: { cta: string }) {
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div className="sx-form sx-form-note" role="status">
        <strong>This is a sample site, so nothing was sent.</strong>
        <p>On your real site, this form delivers customer requests straight to your inbox.</p>
        <Link href="/contact" className="sx-btn sx-btn-a">Request your own site</Link>
      </div>
    )
  }

  return (
    <form className="sx-form" onSubmit={onSubmit}>
      <label>Name<input name="name" autoComplete="off" /></label>
      <label>Phone<input name="phone" type="tel" autoComplete="off" /></label>
      <label>How can we help?<textarea name="message" rows={4} /></label>
      <button type="submit" className="sx-btn sx-btn-p">{cta}</button>
    </form>
  )
}
