import type { Metadata } from 'next'
import Link from 'next/link'
import { Placeholder } from '@/components/Placeholder'
import { StatStrip } from '@/components/StatStrip'
import { SectionHead } from '@/components/SectionHead'

export const metadata: Metadata = {
  title: 'Taamod — Fund your future family',
  description:
    'Taamod helps single frum women fund egg-freezing — quietly, without judgment, and in a way that respects both your halachic questions and your parnassah.',
}

function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <div className="hero-kicker">
              <span className="line" />
              <span className="eyebrow" style={{ color: 'var(--ink-3)' }}>For the woman who is still waiting — and still hoping.</span>
            </div>
            <h1 className="display display-xl">
              Stand,<br />
              <em>and let your future</em><br />
              wait for you.
            </h1>
            <p className="lede">
              Taamod helps single frum women fund egg-freezing — quietly, without
              judgment, and in a way that respects both your halachic questions
              and your parnassah. So you can keep davening for your bashert,
              with a little less pressure on the calendar.
            </p>
            <div className="hero-ctas">
              <Link href="/apply" className="btn btn-clay">
                Apply for funding <span className="btn-arrow">→</span>
              </Link>
              <Link href="/how" className="btn btn-quiet">
                How it works
              </Link>
            </div>
            <div className="hero-note">
              <div>
                <strong>Named for the Bnos Tzelafchad —</strong> five single women
                who stood before Moshe Rabbeinu and said, <em>&ldquo;give us our portion.&rdquo;</em>
                We are standing for ours.
              </div>
            </div>
          </div>
          <div className="hero-art">
            <Placeholder kind="morning" />
          </div>
        </div>
      </div>
    </section>
  )
}

function HomeWhy() {
  return (
    <section className="section section-tight cream">
      <div className="wrap">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 80, alignItems: 'start' }}>
          <div>
            <div className="eyebrow">Why now</div>
            <h2 className="display display-m" style={{ margin: '14px 0 0' }}>
              Biology doesn&apos;t<br />
              <em style={{ fontStyle: 'italic', color: 'var(--clay)' }}>consult our timeline.</em>
            </h2>
          </div>
          <div style={{ fontSize: 18, lineHeight: 1.65, color: 'var(--ink-2)' }}>
            <p style={{ marginTop: 0 }}>
              You&apos;ve been on shidduchim for years. You&apos;ve done the work — on yourself,
              on your hashkafah, on your tefillos. You are still, with Hashem&apos;s help,
              going to build a bayis ne&apos;eman.
            </p>
            <p>
              But the numbers don&apos;t wait. A woman&apos;s egg count and quality begin to
              decline meaningfully in her early thirties. Freezing eggs now — while
              you are still single — is the medical equivalent of holding the door
              open. It is not giving up. It is <strong style={{ color: 'var(--ink)', fontWeight: 500 }}>refusing
                to close a door that is still open.</strong>
            </p>
            <p style={{ marginBottom: 0 }}>
              Taamod exists because no woman should have to choose between her
              faith, her finances, and her future family.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function HomeStats() {
  return (
    <section className="section section-tight">
      <div className="wrap">
        <StatStrip items={[
          { num: 'up to $12k', label: 'Per recipient, toward retrieval, medication, and first-year storage' },
          { num: '100%', label: 'Confidential — your rav, your parents, your shadchan never need to know' },
          { num: '3 cycles', label: 'Supported if medically indicated, not just one' },
          { num: '5786', label: 'Year we opened applications — with more than 60 women funded' },
        ]} />
      </div>
    </section>
  )
}

function HomeThreePillars() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead
          eyebrow="What we do"
          title="Three things, done with care."
          lede="Taamod is not a clinic and not a matchmaker. We are a cheder of women who fund, guide, and sit beside you through a process most people never see."
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
          <div className="card">
            <div className="eyebrow" style={{ color: 'var(--clay)' }}>01 — Fund</div>
            <h3>The money, handled.</h3>
            <p>
              Grants of $4,000–$12,000 paid directly to your chosen clinic. No
              loan, no repayment, no strings. You never see a bill for what we cover.
            </p>
            <Link className="link" style={{ marginTop: 18, display: 'inline-block' }} href="/how">See what&apos;s covered →</Link>
          </div>
          <div className="card">
            <div className="eyebrow" style={{ color: 'var(--clay)' }}>02 — Guide</div>
            <h3>A chavrusa for the process.</h3>
            <p>
              Every recipient is paired with a <em className="serif-italic">madricha</em> —
              a woman who has been through it. She&apos;ll help you pick a clinic,
              understand your lab work, and decide what to tell whom.
            </p>
            <Link className="link" style={{ marginTop: 18, display: 'inline-block' }} href="/stories">Meet our madrichos →</Link>
          </div>
          <div className="card">
            <div className="eyebrow" style={{ color: 'var(--clay)' }}>03 — Hold</div>
            <h3>Halachic clarity, on call.</h3>
            <p>
              We work with poskim across the hashkafic spectrum who have spent
              years on these questions. Your shailos get real answers —
              from someone who actually understands the medicine and the halacha.
            </p>
            <Link className="link" style={{ marginTop: 18, display: 'inline-block' }} href="/resources">Read the guidance →</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function HomePullquote() {
  return (
    <section className="section section-tight plum">
      <div className="wrap">
        <div className="pullquote" style={{ color: 'var(--paper)' }}>
          I wasn&apos;t ready to be a mother without a husband. I was ready to stop
          losing sleep over whether I&apos;d still be able to be one when he came.
        </div>
        <div className="pullquote-attr" style={{ color: 'var(--paper-2)' }}>
          — R., 34 · Funded by Taamod, Kislev 5786
        </div>
      </div>
    </section>
  )
}

function HomeCTA() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="cta-block" style={{ background: 'var(--ink)', color: 'var(--paper)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 60, alignItems: 'center' }}>
            <div>
              <div className="eyebrow" style={{ color: 'var(--gold)' }}>The application</div>
              <h2 style={{ color: 'var(--paper)' }}>
                It takes about <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>twenty minutes.</em>
              </h2>
              <p className="lede" style={{ color: 'var(--paper-2)', maxWidth: 520 }}>
                No lengthy essays. No invasive questions. Just enough for us to
                understand where you are and how we can help. Reviewed within 14 days.
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <Link href="/apply" className="btn btn-clay" style={{ fontSize: 16, padding: '18px 28px' }}>
                Begin application <span className="btn-arrow">→</span>
              </Link>
              <div style={{ marginTop: 14, fontSize: 13, color: 'var(--paper-3)' }}>
                or <Link className="link" style={{ color: 'var(--gold)' }} href="/resources">read first</Link>, no rush
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main className="page-enter">
      <Hero />
      <HomeWhy />
      <HomeStats />
      <HomeThreePillars />
      <HomePullquote />
      <HomeCTA />
    </main>
  )
}
