import type { Metadata } from 'next'
import { DonateWidget } from './DonateWidget'
import { SectionHead } from '@/components/SectionHead'

export const metadata: Metadata = {
  title: 'Donate — Fund another woman',
  description: 'Every dollar goes to grants. $12,000 fully funds one woman. Tax-deductible donations.',
}

export default function DonatePage() {
  return (
    <main className="page-enter">
      <section className="section">
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>
            <div>
              <div className="eyebrow">Fund another woman</div>
              <h1 className="display display-l" style={{ margin: '16px 0 28px' }}>
                Twelve thousand dollars <em style={{ fontStyle: 'italic', color: 'var(--clay)' }}>holds a door open.</em>
              </h1>
              <p className="lede">
                One retrieval, one woman, one future she gets to keep dreaming about.
                Every dollar we raise goes to grants. Operations are covered separately by
                a small number of founding patrons.
              </p>
              <div className="ornament-line" />
              <div style={{ fontSize: 15, color: 'var(--ink-2)', lineHeight: 1.7 }}>
                <p><strong style={{ color: 'var(--ink)', fontWeight: 500 }}>$12,000 fully funds one woman.</strong> The full grant. One name on our next cycle.</p>
                <p><strong style={{ color: 'var(--ink)', fontWeight: 500 }}>$1,800 covers one month of medication.</strong> Often the single biggest barrier.</p>
                <p><strong style={{ color: 'var(--ink)', fontWeight: 500 }}>$360 underwrites a consultation.</strong> The first step for someone still deciding.</p>
                <p style={{ marginBottom: 0 }}><strong style={{ color: 'var(--ink)', fontWeight: 500 }}>Any amount matters.</strong> Chai, double-chai, whatever you have. It adds up.</p>
              </div>
            </div>
            <DonateWidget />
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="wrap">
          <SectionHead eyebrow="Partners" title="A small group of women quietly doing a large amount of good." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28 }}>
            {['The Tzelafchad Circle', 'Monthly Chavrusos', 'Corporate Match', 'Legacy Giving'].map(t => (
              <div key={t} style={{ borderTop: '1px solid var(--paper-3)', paddingTop: 24 }}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 22, marginBottom: 10 }}>{t}</div>
                <a className="link" style={{ fontSize: 14 }}>Learn more →</a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
