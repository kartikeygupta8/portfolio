import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

// Freya waitlist: each signup is emailed to the site owner (same Gmail SMTP as the contact form).

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

export async function POST(req: NextRequest) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.error('[waitlist] Missing SMTP_USER or SMTP_PASS')
    return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 })
  }

  let body: { name?: string; email?: string; role?: string; task?: string; website?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  // Honeypot: real people never fill the hidden "website" field.
  if (body.website) return NextResponse.json({ ok: true })

  const email = (body.email ?? '').trim().slice(0, 200)
  const name = (body.name ?? '').trim().slice(0, 100)
  const role = (body.role ?? '').trim().slice(0, 100)
  const task = (body.task ?? '').trim().slice(0, 1000)

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address' }, { status: 400 })
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  })

  const rows: [string, string][] = [
    ['Email', email],
    ['Name', name || '-'],
    ['Who they are', role || '-'],
    ['First task for Freya', task || '-'],
  ]

  try {
    await transporter.sendMail({
      from: `"Freya Waitlist" <${process.env.SMTP_USER}>`,
      to: process.env.SMTP_USER,
      replyTo: name ? `"${name.replace(/"/g, '')}" <${email}>` : email,
      subject: `Freya waitlist: ${name || email}`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
      html: `<div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto;padding:28px;background:#F5EFE3;border-radius:12px;color:#1B1A17">
        <h2 style="margin:0 0 18px;font-size:19px">New Freya waitlist signup</h2>
        <table style="width:100%;border-collapse:collapse">${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:8px 0;font-size:13px;color:#6B655B;width:150px;vertical-align:top">${k}</td><td style="padding:8px 0;font-size:14px;white-space:pre-wrap">${esc(v)}</td></tr>`,
          )
          .join('')}</table>
      </div>`,
    })
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[waitlist] SMTP error:', err)
    return NextResponse.json({ error: 'Could not save your signup. Please try again.' }, { status: 500 })
  }
}
