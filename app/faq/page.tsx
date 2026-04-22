import type { Metadata } from 'next'
import { FaqList } from './FaqList'

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Questions about egg-freezing, halacha, our funding, confidentiality, and more — asked and answered.',
}

export default function FaqPage() {
  return (
    <main className="page-enter">
      <section className="section">
        <div className="wrap-narrow">
          <div style={{ marginBottom: 70 }}>
            <div className="eyebrow">FAQ</div>
            <h1 className="display display-l" style={{ margin: '16px 0 28px' }}>
              Questions, <em style={{ fontStyle: 'italic', color: 'var(--clay)' }}>asked and answered.</em>
            </h1>
            <p className="lede">
              If we haven&apos;t answered yours, email hello@taamod.org or book a
              confidential call. A real person — a frum woman — will respond.
            </p>
          </div>
          <FaqList />
        </div>
      </section>
    </main>
  )
}
