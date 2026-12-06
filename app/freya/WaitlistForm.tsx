'use client'

import { useState } from 'react'

const ROLES = ['Solo founder / freelancer', 'Developer', 'Shop or business owner', 'Busy professional', 'Accessibility need', 'Just curious']

export function WaitlistForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setState('sending')
    setError('')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const out = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(out.error || 'Something went wrong')
      setState('done')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <div className="fw-card fw-done" role="status">
        <h3>You&apos;re on the list 🎉</h3>
        <p>Thanks! I&apos;ll email you as soon as Freya is ready for early users.</p>
      </div>
    )
  }

  return (
    <form className="fw-card fw-form" onSubmit={onSubmit}>
      <label>
        <span>Email <i aria-hidden="true">*</i></span>
        <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
      </label>
      <label>
        Name
        <input name="name" autoComplete="name" placeholder="Optional" />
      </label>
      <label>
        Which fits you best?
        <select name="role" defaultValue="">
          <option value="">Choose one (optional)</option>
          {ROLES.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </label>
      <label>
        What&apos;s the first task you&apos;d hand to Freya?
        <textarea name="task" rows={3} placeholder="e.g. Find my invoice PDF and email it to my CA" />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" className="fw-hp" aria-hidden="true" />
      <button type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Joining…' : 'Join the waitlist →'}
      </button>
      {state === 'error' && <p className="fw-err">{error}</p>}
      <p className="fw-note">No spam. Just one email when it&apos;s your turn.</p>
    </form>
  )
}
