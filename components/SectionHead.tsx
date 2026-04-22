interface SectionHeadProps {
  eyebrow: string
  title: string
  lede?: string
  align?: 'split' | 'center'
}

export function SectionHead({ eyebrow, title, lede, align = 'split' }: SectionHeadProps) {
  if (align === 'center') {
    return (
      <div style={{ textAlign: 'center', maxWidth: 780, margin: '0 auto 60px' }}>
        <div className="eyebrow" style={{ marginBottom: 14 }}>{eyebrow}</div>
        <h2 className="display display-m" style={{ margin: '0 0 20px' }}>{title}</h2>
        {lede && <p className="lede" style={{ margin: 0 }}>{lede}</p>}
      </div>
    )
  }
  return (
    <div className="section-head">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2>{title}</h2>
      </div>
      {lede && <p className="lede" style={{ margin: 0 }}>{lede}</p>}
    </div>
  )
}
