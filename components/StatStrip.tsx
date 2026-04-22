interface StatItem {
  num: string
  label: string
}

export function StatStrip({ items }: { items: StatItem[] }) {
  return (
    <div className="stat-strip">
      {items.map((it, i) => (
        <div key={i} className="stat">
          <div className="stat-num">{it.num}</div>
          <div className="stat-label">{it.label}</div>
        </div>
      ))}
    </div>
  )
}
