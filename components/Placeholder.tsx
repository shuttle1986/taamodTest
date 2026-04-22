interface PlaceholderProps {
  kind?: 'morning' | 'candle' | 'botanical' | 'hands' | 'interior' | 'pomegranate' | 'script' | 'sunrise' | 'linen'
  label?: string
  className?: string
  style?: React.CSSProperties
}

export function Placeholder({ kind = 'morning', label, className = '', style = {} }: PlaceholderProps) {
  return (
    <div className={'ph ' + className} style={style}>
      <Render kind={kind} />
      {label && <div className="ph-label">{label}</div>}
    </div>
  )
}

function Render({ kind }: { kind: string }) {
  switch (kind) {
    case 'morning': return <Morning />
    case 'candle': return <Candle />
    case 'botanical': return <Botanical />
    case 'hands': return <Hands />
    case 'interior': return <Interior />
    case 'pomegranate': return <Pomegranate />
    case 'script': return <Script />
    case 'sunrise': return <Sunrise />
    case 'linen': return <Linen />
    default: return <Morning />
  }
}

function Morning() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style={{ display: 'block' }}>
      <defs>
        <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5d4b8" />
          <stop offset="0.5" stopColor="#eab894" />
          <stop offset="1" stopColor="#c87758" />
        </linearGradient>
        <radialGradient id="sun1" cx="0.7" cy="0.35" r="0.4">
          <stop offset="0" stopColor="#fce8c4" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fce8c4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#sky1)" />
      <rect width="400" height="500" fill="url(#sun1)" />
      <circle cx="280" cy="175" r="55" fill="#fef3d9" opacity="0.85" />
      <rect x="40" y="60" width="320" height="2" fill="#231a14" opacity="0.15" />
      <rect x="40" y="250" width="320" height="2" fill="#231a14" opacity="0.15" />
      <rect x="40" y="440" width="320" height="2" fill="#231a14" opacity="0.15" />
      <rect x="198" y="60" width="2" height="380" fill="#231a14" opacity="0.15" />
      <g opacity="0.65" fill="#4a2d3a">
        <path d="M 60 500 Q 65 400 80 350 Q 70 330 90 310 Q 80 290 100 290 Q 95 270 115 280 Q 120 260 135 280 Q 150 270 150 295 Q 165 290 160 315 Q 175 320 165 340 Q 175 360 155 370 Q 160 400 140 410 L 140 500 Z" />
      </g>
    </svg>
  )
}

function Candle() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style={{ display: 'block' }}>
      <defs>
        <radialGradient id="glow1" cx="0.5" cy="0.35" r="0.55">
          <stop offset="0" stopColor="#fce8c4" stopOpacity="1" />
          <stop offset="0.35" stopColor="#e8a870" stopOpacity="0.75" />
          <stop offset="1" stopColor="#3a2010" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="#2a1810" />
      <rect width="400" height="500" fill="url(#glow1)" />
      <rect x="170" y="210" width="16" height="150" fill="#f5ede2" rx="1" />
      <rect x="214" y="210" width="16" height="150" fill="#f5ede2" rx="1" />
      <ellipse cx="178" cy="195" rx="5" ry="14" fill="#fce8c4" />
      <ellipse cx="178" cy="198" rx="2.5" ry="7" fill="#c87758" />
      <ellipse cx="222" cy="195" rx="5" ry="14" fill="#fce8c4" />
      <ellipse cx="222" cy="198" rx="2.5" ry="7" fill="#c87758" />
    </svg>
  )
}

function Botanical() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style={{ display: 'block' }}>
      <rect width="400" height="500" fill="#e1d3bd" />
      <g stroke="#5c5838" strokeWidth="1.5" fill="none" opacity="0.8">
        <path d="M 200 480 Q 200 300 200 100" />
        <path d="M 200 420 Q 150 400 140 370 Q 180 380 200 410 Z" fill="#5c5838" />
        <path d="M 200 380 Q 250 360 260 330 Q 220 340 200 370 Z" fill="#5c5838" />
        <path d="M 200 320 Q 150 300 140 270 Q 180 280 200 310 Z" fill="#5c5838" />
        <path d="M 200 280 Q 250 260 260 230 Q 220 240 200 270 Z" fill="#5c5838" />
        <path d="M 200 220 Q 150 200 140 170 Q 180 180 200 210 Z" fill="#5c5838" />
      </g>
      <g fill="#b85c3a">
        <circle cx="200" cy="100" r="22" />
        <circle cx="200" cy="100" r="14" fill="#8a3f24" />
        <circle cx="200" cy="100" r="6" fill="#c89a4e" />
      </g>
    </svg>
  )
}

function Hands() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style={{ display: 'block' }}>
      <defs>
        <linearGradient id="h1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c87758" />
          <stop offset="1" stopColor="#8a3f24" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#h1)" />
      <g fill="#f5d4b8">
        <path d="M 120 340 Q 100 300 120 270 Q 130 255 145 260 Q 155 240 175 250 Q 185 230 200 245 L 200 360 L 150 370 Z" opacity="0.95" />
        <path d="M 280 340 Q 300 300 280 270 Q 270 255 255 260 Q 245 240 225 250 Q 215 230 200 245 L 200 360 L 250 370 Z" opacity="0.95" />
      </g>
      <circle cx="200" cy="290" r="42" fill="#fef3d9" opacity="0.85" />
      <circle cx="200" cy="290" r="22" fill="#fff" opacity="0.9" />
    </svg>
  )
}

function Interior() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style={{ display: 'block' }}>
      <rect width="400" height="500" fill="#eadfcf" />
      <rect width="400" height="340" fill="#eadfcf" />
      <rect y="340" width="400" height="160" fill="#b8996e" />
      <g fill="#231a14">
        <rect x="130" y="220" width="6" height="180" />
        <rect x="260" y="220" width="6" height="180" />
        <rect x="120" y="220" width="150" height="8" />
        <rect x="125" y="330" width="140" height="8" />
        <path d="M 130 220 L 136 160 L 260 160 L 266 220 Z" fill="none" stroke="#231a14" strokeWidth="3" />
      </g>
      <polygon points="0,0 180,0 220,500 0,500" fill="#fff" opacity="0.25" />
    </svg>
  )
}

function Pomegranate() {
  const outerSeeds = Array.from({ length: 50 }, (_, i) => {
    const a = (i / 50) * Math.PI * 2
    const r = 35 + (i % 3) * 22
    return { cx: Math.cos(a) * r, cy: Math.sin(a) * r * 0.92, r: 6 + (i % 2), key: i }
  })
  const innerSeeds = Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2
    return { cx: Math.cos(a) * 15, cy: Math.sin(a) * 14, key: i }
  })
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style={{ display: 'block' }}>
      <rect width="400" height="500" fill="#4a2d3a" />
      <g transform="translate(200 260)">
        <ellipse cx="0" cy="0" rx="130" ry="125" fill="#c8684e" />
        <path d="M 0 -125 Q -10 -140 -5 -155 L 5 -155 Q 10 -140 0 -125" fill="#7a3a2a" />
        <ellipse cx="0" cy="0" rx="115" ry="110" fill="#f5d4b8" />
        {outerSeeds.map(s => <circle key={s.key} cx={s.cx} cy={s.cy} r={s.r} fill="#b85c3a" />)}
        {innerSeeds.map(s => <circle key={s.key} cx={s.cx} cy={s.cy} r={5} fill="#c8684e" />)}
      </g>
    </svg>
  )
}

function Script() {
  const lines = Array.from({ length: 25 }, (_, i) => ({ key: i, y: 80 + i * 15 }))
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style={{ display: 'block' }}>
      <rect width="400" height="500" fill="#faf5ec" />
      <g stroke="#c8ad8a" strokeWidth="0.5" opacity="0.3">
        {lines.map(l => <line key={l.key} x1="60" y1={l.y} x2="340" y2={l.y} />)}
      </g>
      <g fill="#231a14" fontFamily="serif" fontSize="22">
        <text x="340" y="120" textAnchor="end" style={{ direction: 'rtl' }}>ותקרבנה בנות צלפחד</text>
        <text x="340" y="150" textAnchor="end" style={{ direction: 'rtl' }}>ותעמדנה לפני משה</text>
        <text x="340" y="180" textAnchor="end" style={{ direction: 'rtl' }}>ולפני אלעזר הכהן</text>
      </g>
    </svg>
  )
}

function Sunrise() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style={{ display: 'block' }}>
      <defs>
        <linearGradient id="sr" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a2d3a" />
          <stop offset="0.4" stopColor="#b85c3a" />
          <stop offset="0.75" stopColor="#eab894" />
          <stop offset="1" stopColor="#f5ede2" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#sr)" />
      <circle cx="200" cy="370" r="80" fill="#fce8c4" opacity="0.95" />
      <circle cx="200" cy="370" r="120" fill="#fce8c4" opacity="0.25" />
      <rect y="370" width="400" height="130" fill="#231a14" opacity="0.2" />
      <rect y="385" width="400" height="115" fill="#231a14" opacity="0.3" />
    </svg>
  )
}

function Linen() {
  const vLines = Array.from({ length: 40 }, (_, i) => ({ key: i, x: i * 10 }))
  const hLines = Array.from({ length: 50 }, (_, i) => ({ key: i, y: i * 10 }))
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style={{ display: 'block' }}>
      <rect width="400" height="500" fill="#e1d3bd" />
      <g stroke="#b89e78" strokeWidth="1" opacity="0.6">
        {vLines.map(l => <line key={'v' + l.key} x1={l.x} y1="0" x2={l.x} y2="500" />)}
        {hLines.map(l => <line key={'h' + l.key} x1="0" y1={l.y} x2="400" y2={l.y} />)}
      </g>
    </svg>
  )
}
