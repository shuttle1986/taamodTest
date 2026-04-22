import type { Metadata } from 'next'
import { Placeholder } from '@/components/Placeholder'
import { SectionHead } from '@/components/SectionHead'

export const metadata: Metadata = {
  title: 'About',
  description: 'Named for five sisters who refused to disappear. The story of Taamod — who we are, how we started, and what we believe.',
}

const principles = [
  ['Confidentiality is not optional.',
    'Every application, every conversation, every detail is held in strict confidence. Our board members do not even know the names of recipients unless the recipient chooses to share them.'],
  ['Halacha is the frame, not an obstacle.',
    'We work with poskim who understand the medicine. We never tell a woman what her rav should say. We help her ask better questions.'],
  ['No woman pays back a grant.',
    'This is not a loan. It is tzedakah in the fullest sense — given with dignity, received without shame. Alumnae give back when and how they choose.'],
  ['We do not judge timing.',
    '29? 41? It is not our place to say when you should have started davening about this. It is our place to help you now.'],
]

const boardMembers = [
  ['R.F.', 'Founder & director', 'Alumna, 5784'],
  ['M.K.', 'Operations', 'Alumna, 5785'],
  ['A.L.', 'Madricha lead', 'Alumna, 5784'],
  ['Rabbi D. Silverman', 'Halachic advisor', 'Five Towns'],
  ['Dr. S. Weiss', 'Medical advisor', 'Reproductive endocrinologist'],
  ['C.B.', 'Recipient experience', 'Alumna, 5785'],
  ['Y.R.', 'Finance', ''],
  ['+ 2 more', 'Confidential by choice', ''],
]

export default function AboutPage() {
  return (
    <main className="page-enter">
      <section className="section">
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 80, alignItems: 'start' }}>
            <div>
              <div className="eyebrow">About Taamod</div>
              <h1 className="display display-l" style={{ margin: '16px 0 32px' }}>
                Named for five sisters who <em style={{ fontStyle: 'italic', color: 'var(--clay)' }}>refused to disappear.</em>
              </h1>
              <p className="lede" style={{ marginBottom: 28 }}>
                In sefer Bamidbar, the five daughters of Tzelafchad — all of them
                unmarried — came forward and stood before Moshe Rabbeinu.
                <span className="serif-italic"> Vata&apos;amodnah. </span>
                They stood. And they said: <em>our father has died, and we are still
                  here, and we want our portion.</em>
              </p>
              <p style={{ fontSize: 17, lineHeight: 1.7, color: 'var(--ink-2)' }}>
                Moshe brought their question to Hashem. The answer came back:
                <em className="serif-italic"> &ldquo;Kein, bnos Tzelafchad dovros&rdquo; </em>
                — they are right. The halachah of inheritance changed that day,
                because five single women stood up and asked for what was theirs.
              </p>
              <p style={{ fontSize: 17, lineHeight: 1.7, color: 'var(--ink-2)' }}>
                Taamod was founded in 5784 by eight frum women in our late twenties
                and thirties who looked around and realized: we are lonelier than our
                mothers were at our age, and medicine has moved faster than our communities
                have. We started quietly, funding three friends. Now we fund dozens
                each year.
              </p>
              <p style={{ fontSize: 17, lineHeight: 1.7, color: 'var(--ink-2)' }}>
                We are not waiting for permission. We are davening, and we are acting.
              </p>
            </div>
            <div>
              <Placeholder kind="script" style={{ aspectRatio: '4/5' }} />
              <div style={{ marginTop: 18, fontSize: 13, color: 'var(--ink-3)', fontStyle: 'italic' }}>
                ותקרבנה בנות צלפחד · ותעמדנה לפני משה — Bamidbar 27:1–2
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight cream">
        <div className="wrap">
          <SectionHead eyebrow="Principles" title="How we hold this work." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 28 }}>
            {principles.map(([h, p]) => (
              <div key={h} className="card">
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow="Who we are"
            title="A board of eight. A madrichos cohort of thirty-four."
            lede="We don't list our full names here — many of us are still b'shidduchim ourselves. But we are real, we are frum, and we are close enough to walk this with you."
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
            {boardMembers.map(([name, role, sub], i) => (
              <div key={i} style={{ borderTop: '1px solid var(--paper-3)', paddingTop: 20 }}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 22, lineHeight: 1.2, marginBottom: 8 }}>{name}</div>
                <div style={{ fontSize: 13, color: 'var(--ink-2)', marginBottom: 4 }}>{role}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', fontStyle: 'italic' }}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
