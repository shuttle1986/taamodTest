'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Logo } from './Logo'

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/how', label: 'How it works' },
  { href: '/resources', label: 'Resources' },
  { href: '/stories', label: 'Stories' },
  { href: '/about', label: 'About' },
  { href: '/donate', label: 'Donate' },
]

export function Header() {
  const pathname = usePathname()

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Logo />
        <nav className="nav">
          {NAV_ITEMS.map(({ href, label }) => (
            <Link key={href} href={href} className={pathname === href ? 'active' : ''}>
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/apply" className="btn btn-clay btn-sm">
          Apply <span className="btn-arrow">→</span>
        </Link>
      </div>
    </header>
  )
}
