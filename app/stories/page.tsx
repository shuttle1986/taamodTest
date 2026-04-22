import type { Metadata } from 'next'
import { Placeholder } from '@/components/Placeholder'

export const metadata: Metadata = {
  title: 'Stories',
  description: 'Women who stood up. In their own words. Stories from Taamod alumnae, shared with permission, initials only.',
}

const stories = [
  { init: 'R.', age: 34, head: '"I stopped counting yontifs."', kind: 'morning' as const,
    body: 'Six years in shidduchim. I was exhausted. My body was telling me one thing and my bitachon was telling me another. Taamod let me stop pretending those were the same thing.' },
  { init: 'S.', age: 38, head: '"My mother cried. Then she wrote a check."', kind: 'pomegranate' as const,
    body: 'I thought telling my parents would be the hardest part. It was — for about an hour. Then my mother asked how she could help pay for the storage fees my second year.' },
  { init: 'T.', age: 31, head: '"My rav said: do it, and don\'t tell me again."', kind: 'script' as const,
    body: 'I was expecting a whole conversation. He said, quietly, that this is a matir, that many poskim he respects have been clear about it, and that I should go and not make it bigger than it needs to be.' },
  { init: 'N.', age: 36, head: '"The madricha was the whole thing."', kind: 'candle' as const,
    body: 'The money was huge — I could not have done it without the grant. But the person who texted me at 11pm when I was panicking about the injections? That is what I will never forget.' },
  { init: 'D.', age: 29, head: '"I\'m younger than most. I don\'t regret starting early."', kind: 'botanical' as const,
    body: 'People ask why, at 29. Because 29 eggs freeze better than 34 eggs. Because my mother had me at 40 and it was hard. Because I can. That is enough reason.' },
  { init: 'E.', age: 41, head: '"I got engaged nine months later."', kind: 'sunrise' as const,
    body: 'I want to be clear: freezing did not bring my chosson. Hashem did. But knowing I had those eggs changed how I showed up on dates. I was less afraid. I think he could feel it.' },
]

export default function StoriesPage() {
  return (
    <main className="page-enter">
      <section className="section">
        <div className="wrap">
          <div style={{ maxWidth: 820, marginBottom: 70 }}>
            <div className="eyebrow">Stories</div>
            <h1 className="display display-l" style={{ margin: '16px 0 28px' }}>
              Women who stood up. <em style={{ fontStyle: 'italic', color: 'var(--clay)' }}>In their own words.</em>
            </h1>
            <p className="lede">
              Shared with permission, initials only. These are our alumnae — some still single,
              some married, one expecting a baby b&apos;ezras Hashem next Adar.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40, rowGap: 60 }}>
            {stories.map((s, i) => (
              <div key={i} className="story-card">
                <Placeholder kind={s.kind} />
                <div className="story-meta"><span>{s.init} · Age {s.age}</span><span>Alumna</span></div>
                <h3>{s.head}</h3>
                <p>{s.body}</p>
                <a className="link">Read the full story →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section plum section-tight">
        <div className="wrap">
          <div className="pullquote" style={{ color: 'var(--paper)' }}>
            Every woman we fund is a letter in a story Hashem is still writing.
            We do not know the ending. We only know our part.
          </div>
          <div className="pullquote-attr" style={{ color: 'var(--paper-2)' }}>
            — Rochel, Taamod co-founder
          </div>
        </div>
      </section>
    </main>
  )
}
