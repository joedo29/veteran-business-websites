import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { Resend } from 'resend'
import { site } from '@/lib/site'

// Delivery channels, all free, all optional; configure at least one in Vercel:
//   1. Gmail (recommended): GMAIL_USER + GMAIL_APP_PASSWORD. Sends from your Gmail to CONTACT_TO
//      (defaults to GMAIL_USER). Free, up to ~500 messages a day, no domain setup.
//   2. Resend: RESEND_API_KEY (+ RESEND_FROM_EMAIL on a verified domain) + CONTACT_TO.
//   3. Discord: DISCORD_WEBHOOK_URL. Posts each request to a private Discord channel (phone alert).
// The request succeeds if any configured channel delivers it.

function esc(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\n/g, '<br/>')
}

const field = (v: unknown, max: number) => String(v ?? '').trim().slice(0, max)

type Lead = { name: string; business: string; email: string; phone: string; connection: string; need: string; message: string }

function subjectFor(l: Lead) {
  return `New website request: ${l.business}${l.need ? ` (${l.need})` : ''}`
}

function htmlFor(l: Lead) {
  const row = (label: string, value: string) => (value ? `<p><strong>${label}:</strong> ${esc(value)}</p>` : '')
  return `
    <div style="font-family:Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:#222;">
      ${row('Name', l.name)}
      ${row('Business', l.business)}
      ${row('Email', l.email)}
      ${row('Phone', l.phone)}
      ${row('Military connection', l.connection)}
      ${row('What they need', l.need)}
      <hr style="border:none;border-top:1px solid #ddd;margin:16px 0;" />
      <p>${esc(l.message)}</p>
    </div>`
}

function textFor(l: Lead) {
  const lines = [`Name: ${l.name}`, `Business: ${l.business}`, `Email: ${l.email}`]
  if (l.phone) lines.push(`Phone: ${l.phone}`)
  if (l.connection) lines.push(`Military connection: ${l.connection}`)
  if (l.need) lines.push(`What they need: ${l.need}`)
  return `${lines.join('\n')}\n\n${l.message}`
}

async function sendGmail(l: Lead) {
  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '')
  if (!user || !pass) return null
  const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user, pass } })
  await transporter.sendMail({
    from: `"${site.name} Website" <${user}>`,
    to: process.env.CONTACT_TO || user,
    replyTo: `"${l.name}" <${l.email}>`,
    subject: subjectFor(l),
    text: textFor(l),
    html: htmlFor(l),
  })
  return 'gmail'
}

async function sendResend(l: Lead) {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO
  if (!apiKey || !to) return null
  const from = process.env.RESEND_FROM_EMAIL || `${site.name} <onboarding@resend.dev>`
  const { error } = await new Resend(apiKey).emails.send({ from, to, replyTo: l.email, subject: subjectFor(l), html: htmlFor(l) })
  if (error) throw new Error(`${error.name}: ${error.message}`)
  return 'resend'
}

async function sendDiscord(l: Lead) {
  const url = process.env.DISCORD_WEBHOOK_URL
  if (!url) return null
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: `${site.name} Website`, content: `**${subjectFor(l)}**\n${textFor(l)}`.slice(0, 1990), allowed_mentions: { parse: [] } }),
  })
  if (!res.ok) throw new Error(`Discord webhook HTTP ${res.status}`)
  return 'discord'
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  const lead: Lead = {
    name: field(body?.name, 200),
    business: field(body?.business, 200),
    email: field(body?.email, 200).toLowerCase(),
    phone: field(body?.phone, 50),
    connection: field(body?.connection, 100),
    need: field(body?.need, 100),
    message: field(body?.message, 5000),
  }

  // Honeypot: real visitors never fill this in. Pretend success so bots move on.
  if (body?.website) return NextResponse.json({ ok: true })

  if (!lead.name || !lead.business || !lead.message) {
    return NextResponse.json({ error: 'Name, business name and a short description are required.' }, { status: 400 })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return NextResponse.json({ error: 'A valid email is required.' }, { status: 400 })
  }

  const results = await Promise.allSettled([sendGmail(lead), sendResend(lead), sendDiscord(lead)])
  const delivered = results.flatMap((r) => (r.status === 'fulfilled' && r.value ? [r.value] : []))
  const failures = results.flatMap((r, i) => (r.status === 'rejected' ? [`${['gmail', 'resend', 'discord'][i]}: ${String(r.reason?.message ?? r.reason)}`] : []))

  // Shows up in Vercel → Logs.
  if (failures.length) console.error('Contact delivery problems:', failures.join(' | '))

  if (delivered.length) return NextResponse.json({ ok: true })

  if (!failures.length) {
    console.error('Contact form: no delivery channel configured (set GMAIL_USER + GMAIL_APP_PASSWORD).')
    return NextResponse.json({ error: `The form is not working right now. Please call or text ${site.phone} and I will help you directly.` }, { status: 500 })
  }
  return NextResponse.json(
    { error: `Sorry, your request did not go through. Please call or text ${site.phone} and I will get back to you.` },
    { status: 502 },
  )
}
