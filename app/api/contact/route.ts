import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { site } from '@/lib/site'

function esc(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\n/g, '<br/>')
}

const field = (v: unknown, max: number) => String(v ?? '').trim().slice(0, max)

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  const name = field(body?.name, 200)
  const business = field(body?.business, 200)
  const email = field(body?.email, 200).toLowerCase()
  const phone = field(body?.phone, 50)
  const connection = field(body?.connection, 100)
  const need = field(body?.need, 100)
  const message = field(body?.message, 5000)

  // Honeypot: real visitors never fill this in. Pretend success so bots move on.
  if (body?.website) return NextResponse.json({ ok: true })

  if (!name || !business || !message) {
    return NextResponse.json({ error: 'Name, business name and a short description are required.' }, { status: 400 })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'A valid email is required.' }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL ?? 'Website Requests <onboarding@resend.dev>'
  const to = process.env.CONTACT_TO

  if (!apiKey || !to) {
    console.error('Missing RESEND_API_KEY or CONTACT_TO')
    return NextResponse.json({ error: `The form is not working right now. Please call or text ${site.phone} and I will help you directly.` }, { status: 500 })
  }

  const row = (label: string, value: string) => (value ? `<p><strong>${label}:</strong> ${esc(value)}</p>` : '')

  const resend = new Resend(apiKey)
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: `New website request: ${business}${need ? ` (${need})` : ''}`,
    html: `
      <div style="font-family:Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:#222;">
        ${row('Name', name)}
        ${row('Business', business)}
        ${row('Email', email)}
        ${row('Phone', phone)}
        ${row('Military connection', connection)}
        ${row('What they need', need)}
        <hr style="border:none;border-top:1px solid #ddd;margin:16px 0;" />
        <p>${esc(message)}</p>
      </div>`,
  })

  if (error) {
    // Shows up in Vercel → Logs. A common cause is an unverified sender domain in Resend
    // (RESEND_FROM_EMAIL on a domain whose DNS records are not added and verified yet).
    console.error('Contact email failed:', error.name, error.message, { from, to })
    return NextResponse.json(
      { error: `Sorry, your request did not go through. Please call or text ${site.phone} and I will get back to you.` },
      { status: 502 },
    )
  }
  return NextResponse.json({ ok: true })
}
