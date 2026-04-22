import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Partner Clinics',
  description: 'Thirty-two clinics we actually recommend. Vetted for clinical quality, cost transparency, and modesty accommodations.',
}

const clinics = [
  { name: 'Extend Fertility', city: 'New York, NY', notes: 'Experienced with our community. Modesty accommodations available.' },
  { name: 'RMA of New York', city: 'Manhattan & Long Island', notes: 'Female REs available. Separate waiting area by request.' },
  { name: 'CCRM', city: 'Boston, MA', notes: 'High success rates. Strong kosher medication coordination.' },
  { name: 'Shady Grove Fertility', city: 'Baltimore / DC', notes: 'Several observant patients — familiar with shabbos timing.' },
  { name: 'Assuta Ramat HaHayal', city: 'Tel Aviv, Israel', notes: 'Taharas hamishpacha protocols. Hebrew and English.' },
  { name: 'Hadassah Ein Kerem', city: 'Jerusalem, Israel', notes: 'Works closely with the Puah Institute on all halachic questions.' },
  { name: 'Create Fertility', city: 'London, UK', notes: 'Mild-stimulation focus. Well-known within the Anglo frum world.' },
  { name: 'Aish Tikvah Partners', city: 'Toronto, ON', notes: 'Smaller practice. Personalized. Female-only procedure team on request.' },
]

export default function ClinicsPage() {
  return (
    <main className="page-enter">
      <section className="section">
        <div className="wrap">
          <div style={{ maxWidth: 780, marginBottom: 60 }}>
            <div className="eyebrow">Partner clinics</div>
            <h1 className="display display-l" style={{ margin: '16px 0 28px' }}>
              Thirty-two clinics we <em style={{ fontStyle: 'italic', color: 'var(--clay)' }}>actually recommend.</em>
            </h1>
            <p className="lede">
              Across the US, UK, Israel, and Canada. Each one vetted for
              clinical quality, cost transparency, and — crucially — the ability
              to accommodate our needs without us having to explain ourselves.
            </p>
          </div>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 0,
            border: '1px solid var(--paper-3)', borderRadius: 'var(--radius)',
            overflow: 'hidden', background: 'var(--cream)',
          }}>
            {clinics.map((c, i) => (
              <div key={i} style={{
                padding: 30,
                borderBottom: i < clinics.length - 2 ? '1px solid var(--paper-3)' : 'none',
                borderRight: i % 2 === 0 ? '1px solid var(--paper-3)' : 'none',
              }}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 22, fontWeight: 500, marginBottom: 6 }}>{c.name}</div>
                <div style={{ fontSize: 13, color: 'var(--clay)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>{c.city}</div>
                <div style={{ fontSize: 15, color: 'var(--ink-2)', lineHeight: 1.55 }}>{c.notes}</div>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 40, fontSize: 15, color: 'var(--ink-3)', fontStyle: 'italic' }}>
            Your madricha will walk you through the full list in detail — including notes we don&apos;t publish publicly.
          </p>
        </div>
      </section>
    </main>
  )
}
