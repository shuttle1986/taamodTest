import type { Metadata } from 'next'
import { Placeholder } from '@/components/Placeholder'

export const metadata: Metadata = {
  title: 'Resources',
  description: 'Everything we wish someone had told us. Honest writing on the science, the halacha, the money, and the feelings.',
}

const topics = [
  { tag: 'The Science', title: 'What egg-freezing actually involves, in plain language.', read: '8 min read', kind: 'hands' as const },
  { tag: 'Halacha', title: 'An introduction to the shailos — and who is asking them well.', read: '12 min read', kind: 'script' as const },
  { tag: 'The Money', title: "What it costs without us. Why grants exist. What \"success\" means at different ages.", read: '6 min read', kind: 'linen' as const },
  { tag: 'Emotional', title: 'Grief, hope, and the woman in the waiting room.', read: '10 min read', kind: 'candle' as const },
  { tag: 'Shidduchim', title: 'Do I tell him? When? What about the shadchan? A framework, not a rule.', read: '9 min read', kind: 'pomegranate' as const },
  { tag: 'After', title: "What it's like to live with frozen eggs. The quiet, the relief, the occasional doubt.", read: '7 min read', kind: 'interior' as const },
]

export default function ResourcesPage() {
  return (
    <main className="page-enter">
      <section className="section">
        <div className="wrap">
          <div style={{ maxWidth: 820, marginBottom: 70 }}>
            <div className="eyebrow">Resources</div>
            <h1 className="display display-l" style={{ margin: '16px 0 28px' }}>
              Everything we <em style={{ fontStyle: 'italic', color: 'var(--clay)' }}>wish</em> someone had told us.
            </h1>
            <p className="lede">
              Honest writing on the science, the halacha, the money, and the feelings.
              Written by women who have been through it, reviewed by doctors and poskim we trust.
              Read before you apply, read after, or just read.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
            {topics.map((t, i) => (
              <div key={i} className="story-card">
                <Placeholder kind={t.kind} />
                <div className="story-meta"><span>{t.tag}</span><span>{t.read}</span></div>
                <h3>{t.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight cream">
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 60, alignItems: 'start' }}>
            <div>
              <div className="eyebrow">Featured</div>
              <h2 className="display display-m" style={{ margin: '14px 0 0' }}>
                <em style={{ fontStyle: 'italic' }}>A note to the woman</em> reading this at 2 a.m.
              </h2>
            </div>
            <div style={{ fontSize: 18, lineHeight: 1.7, color: 'var(--ink-2)' }}>
              <p style={{ marginTop: 0 }}>
                If you are reading this late at night, after a date that didn&apos;t go anywhere,
                or after another engagement, or after another yontif alone at your parents&apos;
                table — we see you. We have been you.
              </p>
              <p>
                Freezing your eggs is not a statement. It is not a concession.
                It is a door you are choosing to leave unlocked. That is all. You
                can still daven. You can still hope. You can still believe, with
                full emunah, that the right person is a month away.
              </p>
              <p style={{ marginBottom: 0 }}>
                You can also — quietly, practically, without telling a soul —
                give yourself a little more time.
              </p>
              <a className="link" style={{ marginTop: 22, display: 'inline-block' }}>Read the full essay →</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
