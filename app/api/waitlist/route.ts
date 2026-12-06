import { NextRequest, NextResponse } from 'next/server'

// Freya waitlist: each signup is saved in the LinkedIn panel's database (it shows on the panel's Waitlist page).
// The panel URL can be overridden with WAITLIST_ENDPOINT; no secret is needed, the panel accepts only these fields.
const ENDPOINT = process.env.WAITLIST_ENDPOINT || 'https://linkedin.kartikeygupta.co/public/waitlist'

export async function POST(req: NextRequest) {
  let body: { name?: string; email?: string; role?: string; task?: string; website?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  // Honeypot: real people never fill the hidden "website" field.
  if (body.website) return NextResponse.json({ ok: true })

  const email = String(body.email ?? '').trim().slice(0, 200)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address' }, { status: 400 })
  }

  const visitor = (req.headers.get('x-forwarded-for') ?? '').split(',')[0]?.trim() ?? ''
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-visitor-ip': visitor },
      body: JSON.stringify({
        product: 'freya',
        email,
        name: String(body.name ?? '').slice(0, 100),
        role: String(body.role ?? '').slice(0, 100),
        task: String(body.task ?? '').slice(0, 1000),
      }),
      signal: AbortSignal.timeout(15_000),
      cache: 'no-store',
    })
    const out = (await res.json().catch(() => ({}))) as { error?: string }
    if (!res.ok) {
      console.error('[waitlist] panel answered', res.status, out.error)
      const message = res.status === 400 || res.status === 429 ? out.error : undefined
      return NextResponse.json({ error: message || 'Could not save your signup. Please try again.' }, { status: res.status === 429 ? 429 : 502 })
    }
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[waitlist] could not reach the panel:', err)
    return NextResponse.json({ error: 'Could not save your signup. Please try again.' }, { status: 502 })
  }
}
