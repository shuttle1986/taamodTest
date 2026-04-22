import type { Metadata } from 'next'
import Link from 'next/link'
import { SectionHead } from '@/components/SectionHead'

export const metadata: Metadata = {
  title: 'How It Works',
  description: 'Six steps, over roughly three to six months. From application to retrieval — everything we do with you and for you.',
}

const steps = [
  {
    num: 'I.',
    eyebrow: 'Day one',
    title: 'You apply, in confidence.',
    body: 'A short form — about twenty minutes. You tell us your age, your community, whether you have a rav or poseik you want to loop in, and a rough sense of your parnassah. We never contact anyone on your behalf without asking.',
  },
  {
    num: 'II.',
    eyebrow: 'Within two weeks',
    title: 'You hear back.',
    body: 'A brief call with one of our board members — all frum women, most in their thirties and forties. We talk through fit, timing, and what clinic options make sense for your geography and hashkafah. No decisions yet.',
  },
  {
    num: 'III.',
    eyebrow: 'Your madricha',
    title: 'You meet your chavrusa.',
    body: "If approved, you are matched with a madricha — a woman who has been through retrieval herself. She'll help you navigate the medical intake, sit with you through your first shailos to your poseik, and be a phone call away for the hard days.",
  },
  {
    num: 'IV.',
    eyebrow: 'The clinic',
    title: 'You choose where and when.',
    body: 'We have relationships with over thirty clinics across the US, UK, and Israel — including several with modesty protocols and experience with our community. Your madricha helps you pick. You are never pressured to start before you’re ready.',
  },
  {
    num: 'V.',
    eyebrow: 'The grant',
    title: 'We pay the clinic directly.',
    body: 'Up to $12,000 — covering consultation, medication, retrieval, and the first year of storage. Payment goes clinic-to-clinic. You never float the money, never submit receipts, never file for reimbursement.',
  },
  {
    num: 'VI.',
    eyebrow: 'After',
    title: 'You go back to living.',
    body: "That's it. Your eggs are frozen, you owe us nothing, and you return to the work of finding your bashert — with one less weight on your shoulders. Some of our alumnae come back as madrichos. Many quietly become our biggest donors.",
  },
]

export default function HowPage() {
  return (
    <main className="page-enter">
      <section className="section">
        <div className="wrap">
          <div style={{ maxWidth: 780, marginBottom: 80 }}>
            <div className="eyebrow">How it works</div>
            <h1 className="display display-l" style={{ margin: '16px 0 28px' }}>
              Six steps, over roughly <em style={{ fontStyle: 'italic', color: 'var(--clay)' }}>three to six months.</em>
            </h1>
            <p className="lede">
              The medical process takes about two weeks of active treatment. Everything
              around it — the decision-making, the shailos, the choosing of clinics — takes
              as long as you need it to.
            </p>
          </div>

          <div className="steps">
            {steps.map((s, i) => (
              <div key={i} className="step">
                <div className="step-num">{s.num}</div>
                <div>
                  <div className="step-meta">{s.eyebrow}</div>
                  <h3>{s.title}</h3>
                </div>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight cream">
        <div className="wrap">
          <SectionHead eyebrow="What the grant covers" title="No surprises. No receipts." />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
            <div className="card">
              <h3>Covered in full</h3>
              <ul style={{ paddingLeft: 20, color: 'var(--ink-2)', fontSize: 15, lineHeight: 1.8 }}>
                <li>Initial consultation &amp; fertility workup</li>
                <li>All medications for one cycle</li>
                <li>Monitoring appointments and bloodwork</li>
                <li>The retrieval procedure itself (sedation included)</li>
                <li>Cryopreservation and first year of storage</li>
                <li>Travel stipend if the nearest modesty-aware clinic is over 90 miles away</li>
              </ul>
            </div>
            <div className="card">
              <h3>What we don&apos;t cover (and why)</h3>
              <ul style={{ paddingLeft: 20, color: 'var(--ink-2)', fontSize: 15, lineHeight: 1.8 }}>
                <li>Storage past year one — we&apos;ll help you plan, most clinics charge ~$500/year</li>
                <li>Genetic testing add-ons — discuss with your rav first</li>
                <li>Lost wages — we&apos;re working on this, b&apos;ezras Hashem</li>
                <li>A second or third cycle, unless your RE specifically recommends it</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="cta-block" style={{ background: 'var(--clay)', color: 'var(--cream)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 40, flexWrap: 'wrap' }}>
              <h2 style={{ color: 'var(--cream)', margin: 0 }}>Ready to start?</h2>
              <Link href="/apply" className="btn" style={{ background: 'var(--cream)', color: 'var(--ink)' }}>
                Begin application <span className="btn-arrow">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
