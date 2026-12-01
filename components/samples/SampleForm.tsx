'use client'

import Link from 'next/link'
import { FormEvent, useState } from 'react'

export type Field = {
  name: string
  label: string
  type?: 'text' | 'tel' | 'email' | 'date' | 'textarea' | 'select'
  options?: string[]
  wide?: boolean
}

// Sample-site form. It never sends anything: submitting explains that the business is
// fictional and points to the real request form. Each site styles it through className.
export default function SampleForm({ fields, submit, className }: { fields: Field[]; submit: string; className?: string }) {
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div className={className} role="status" data-sent="true">
        <p><strong>This is a sample site, so nothing was sent.</strong></p>
        <p>On your real site, this form delivers customer requests straight to your inbox.</p>
        <p><Link href="/contact">Request your own site →</Link></p>
      </div>
    )
  }

  return (
    <form className={className} onSubmit={onSubmit}>
      {fields.map((f) => (
        <label key={f.name} data-wide={f.wide || f.type === 'textarea' ? 'true' : undefined}>
          <span>{f.label}</span>
          {f.type === 'textarea' ? (
            <textarea name={f.name} rows={4} />
          ) : f.type === 'select' ? (
            <select name={f.name} defaultValue="">
              <option value="" disabled>Choose one</option>
              {f.options?.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : (
            <input name={f.name} type={f.type ?? 'text'} autoComplete="off" />
          )}
        </label>
      ))}
      <button type="submit">{submit}</button>
    </form>
  )
}
