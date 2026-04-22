'use client'

import { useState } from 'react'
import Link from 'next/link'

type FormData = {
  age: string
  city: string
  stage: string
  rav: string
  reason: string
  timeline: string
  contact: string
  email: string
}

const STAGES = [
  ['just-learning', 'Just learning', "I'm reading about this for the first time"],
  ['considering', 'Considering seriously', "I've been thinking about it for a while"],
  ['ready', 'Ready to start', 'I want to do this as soon as I can'],
  ['consulted', 'Already consulted a clinic', "I've done some of the medical workup"],
] as const

const RAV_OPTIONS = [
  ['have', "Yes — I'll loop in my own rav"],
  ['need', 'Not currently — I\'d like help finding one'],
  ['private', "I'd rather handle this part privately"],
] as const

const TIMELINES = [
  ['3mo', 'Within 3 months'],
  ['6mo', 'In the next 3–6 months'],
  ['year', 'Sometime in the next year'],
  ['unsure', "Not sure yet — I just want to know I qualify"],
] as const

function RadioOpt({ selected, onClick, title, sub }: { selected: boolean; onClick: () => void; title: string; sub?: string }) {
  return (
    <div className={'radio-opt ' + (selected ? 'selected' : '')} onClick={onClick}>
      <span className="dot" />
      <div>
        <div style={{ fontWeight: 500 }}>{title}</div>
        {sub && <div style={{ fontSize: 13, color: 'var(--ink-3)' }}>{sub}</div>}
      </div>
    </div>
  )
}

export function ApplyForm() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormData>({ age: '', city: '', stage: '', rav: '', reason: '', timeline: '', contact: '', email: '' })
  const update = (k: keyof FormData, v: string) => setForm(f => ({ ...f, [k]: v }))

  const steps = [
    {
      title: 'About you',
      body: (
        <>
          <p className="lede" style={{ marginBottom: 36 }}>
            Start where you&apos;re comfortable. You can save and come back later — we&apos;ll email you a private link.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div className="form-field">
              <label>Age</label>
              <input type="number" value={form.age} onChange={e => update('age', e.target.value)} placeholder="34" />
            </div>
            <div className="form-field">
              <label>Where you live</label>
              <input value={form.city} onChange={e => update('city', e.target.value)} placeholder="Flatbush, Teaneck, Golders Green…" />
            </div>
          </div>
          <div className="form-field">
            <label>Where are you right now?</label>
            <div className="radio-group">
              {STAGES.map(([k, title, sub]) => (
                <RadioOpt key={k} selected={form.stage === k} onClick={() => update('stage', k)} title={title} sub={sub} />
              ))}
            </div>
          </div>
        </>
      ),
    },
    {
      title: 'Your framework',
      body: (
        <>
          <p className="lede" style={{ marginBottom: 36 }}>
            Two questions to help us match you with the right madricha and, if you want, the right rav.
          </p>
          <div className="form-field">
            <label>Do you have a rav or poseik you&apos;d want involved?</label>
            <div className="radio-group">
              {RAV_OPTIONS.map(([k, t]) => (
                <RadioOpt key={k} selected={form.rav === k} onClick={() => update('rav', k)} title={t} />
              ))}
            </div>
          </div>
          <div className="form-field">
            <label>In your own words — what&apos;s bringing you here?</label>
            <textarea rows={5} value={form.reason} onChange={e => update('reason', e.target.value)}
              placeholder="No right answer. We read every one of these carefully." />
            <div className="help">A few sentences is plenty. This is for context, not judgment.</div>
          </div>
        </>
      ),
    },
    {
      title: 'Timing & contact',
      body: (
        <>
          <p className="lede" style={{ marginBottom: 36 }}>
            Almost done. How should we reach you?
          </p>
          <div className="form-field">
            <label>When would you ideally start?</label>
            <div className="radio-group">
              {TIMELINES.map(([k, t]) => (
                <RadioOpt key={k} selected={form.timeline === k} onClick={() => update('timeline', k)} title={t} />
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div className="form-field">
              <label>First name (or initial)</label>
              <input value={form.contact} onChange={e => update('contact', e.target.value)} placeholder="R. or Rivka" />
            </div>
            <div className="form-field">
              <label>Private email</label>
              <input type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="a private inbox you check" />
            </div>
          </div>
          <div className="form-field">
            <div className="help" style={{ fontStyle: 'normal', color: 'var(--ink-2)' }}>
              We&apos;ll reply within 14 days from <strong>hello@taamod.org</strong>. Our subject lines are generic — the email will
              never say &ldquo;egg-freezing&rdquo; or &ldquo;Taamod&rdquo; in the subject unless you tell us it&apos;s safe.
            </div>
          </div>
        </>
      ),
    },
    {
      title: 'Sent.',
      body: (
        <div style={{ textAlign: 'center', padding: '40px 0 20px' }}>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 32, fontStyle: 'italic', color: 'var(--clay)', marginBottom: 20 }}>
            תעמוד
          </div>
          <h2 className="display display-m" style={{ margin: '0 0 20px' }}>Your application is in.</h2>
          <p className="lede" style={{ maxWidth: 540, margin: '0 auto 32px' }}>
            A board member will email you within 14 days. In the meantime —
            be kind to yourself. You just did a quietly brave thing.
          </p>
          <Link href="/" className="btn btn-ghost">
            Return to home
          </Link>
        </div>
      ),
    },
  ]

  const s = steps[step]
  const isLast = step === steps.length - 1

  return (
    <>
      <div style={{ marginBottom: 40 }}>
        <div className="eyebrow">Apply · confidential</div>
        <h1 className="display display-l" style={{ margin: '16px 0 0' }}>{s.title}</h1>
      </div>
      {!isLast && (
        <div className="progress-rail">
          {steps.slice(0, -1).map((_, i) => (
            <div key={i} className={'seg ' + (i <= step ? 'done' : '')} />
          ))}
        </div>
      )}
      <div>{s.body}</div>
      {!isLast && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 40, paddingTop: 24, borderTop: '1px solid var(--paper-3)' }}>
          <button className="btn btn-quiet" disabled={step === 0}
            style={{ opacity: step === 0 ? 0.3 : 1 }}
            onClick={() => setStep(Math.max(0, step - 1))}>← Back</button>
          <button className="btn btn-clay" onClick={() => setStep(step + 1)}>
            {step === steps.length - 2 ? 'Send application' : 'Continue'} <span className="btn-arrow">→</span>
          </button>
        </div>
      )}
    </>
  )
}
