import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { WaitlistForm } from './WaitlistForm'
import './freya.css'

export const metadata: Metadata = {
  title: 'Freya — a voice AI that runs your PC · Join the waitlist',
  description:
    'Talk to your Windows PC in Hindi, English or both. Freya browses in your Chrome, finds and attaches files, watches your coding projects and always asks before anything risky. Join the early-access waitlist.',
  alternates: { canonical: 'https://www.kartikeygupta.co/freya' },
  openGraph: {
    title: 'Freya — a voice AI that runs your PC',
    description: 'Talk to your computer in Hindi, English or both. It does the work. Join the waitlist.',
    url: 'https://www.kartikeygupta.co/freya',
    type: 'website',
  },
}

const FOR_WHO = [
  { who: 'Solo founders & freelancers', why: 'Many projects, one laptop. Ask what every project did while you were away.' },
  { who: 'Developers using AI coding tools', why: 'Know which session is done and which one is waiting on you, from your phone.' },
  { who: 'Shop & small-business owners', why: '“Bill banao, WhatsApp kar do.” Chores done without learning new software.' },
  { who: 'Anyone a keyboard doesn’t suit', why: 'Parents, elders, and people for whom a mouse and keyboard are hard work.' },
]

const FEATURES = [
  { t: 'Speaks your language', d: 'Hindi, English or Hinglish, even mixed in one sentence.' },
  { t: 'Laptop or phone', d: 'Say “Hey Freya…” at your desk, or from your phone when you’re away.' },
  { t: 'Browses in your own Chrome', d: 'Uses the sites you are already signed in to. No new accounts.' },
  { t: 'Finds, reads & attaches files', d: 'Digs out the document you mean and puts it where you ask.' },
  { t: 'Watches your coding projects', d: 'Tells you what’s finished and what needs your answer.' },
  { t: 'Asks before anything risky', d: 'Never types passwords, OTPs or card numbers. Only touches folders you allow.' },
  { t: 'Fast', d: 'First words in about a second, because every pause is felt.' },
  { t: 'Keeps working offline', d: 'If an online voice service fails, an offline voice takes over on its own.' },
]

export default function FreyaPage() {
  return (
    <div className="fw">
      <header className="fw-top">
        <Link href="/" className="fw-home">← kartikeygupta.co</Link>
      </header>

      <section className="fw-hero">
        <Image src="/freya-logo.png" alt="Freya logo" width={96} height={96} priority className="fw-logo" />
        <p className="fw-kicker">EARLY ACCESS · WINDOWS</p>
        <h1>
          Talk to your computer.
          <br />
          <em>It does the work.</em>
        </h1>
        <p className="fw-lead">
          Freya is a voice AI that runs your Windows PC. Speak in Hindi, English or both, and she browses, finds files,
          checks your projects and reports back, asking you first before anything risky.
        </p>
        <a href="#join" className="fw-btn">Join the waitlist →</a>
      </section>

      <section className="fw-sec">
        <h2>Who it’s for</h2>
        <div className="fw-grid">
          {FOR_WHO.map((x) => (
            <div key={x.who} className="fw-card">
              <h3>{x.who}</h3>
              <p>{x.why}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="fw-sec">
        <h2>What she does</h2>
        <ul className="fw-feats">
          {FEATURES.map((f) => (
            <li key={f.t}>
              <b>{f.t}</b>
              <span>{f.d}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="fw-sec" id="join">
        <h2>Get early access</h2>
        <p className="fw-sub">Freya is in early testing. Join the list and I’ll email you when a spot opens.</p>
        <WaitlistForm />
      </section>

      <footer className="fw-foot">Built in public by Kartikey Gupta</footer>
    </div>
  )
}
