import Link from 'next/link'

interface LogoProps {
  size?: number
  color?: string
  hebrewColor?: string
}

export function Logo({ size = 26, color = 'var(--ink)', hebrewColor = 'var(--clay)' }: LogoProps) {
  return (
    <Link href="/" className="brand-mark">
      <span className="wordmark" style={{ fontSize: size, color }}> taamod</span>
      <span className="hebrew" style={{ color: hebrewColor, fontSize: size * 0.7 }}>תעמוד</span>
    </Link>
  )
}
