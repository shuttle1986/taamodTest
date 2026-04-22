import Link from 'next/link'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo hebrewColor="#c89a4e" />
            <p style={{ marginTop: 18, maxWidth: 360, color: 'var(--paper-2)', fontSize: 15, lineHeight: 1.55 }}>
              A grassroots initiative — women helping women preserve the possibility
              of family, while we wait b&apos;ezras Hashem for our zivugim.
            </p>
          </div>
          <div>
            <h5>The work</h5>
            <ul>
              <li><Link href="/how">How it works</Link></li>
              <li><Link href="/apply">Apply for funding</Link></li>
              <li><Link href="/clinics">Partner clinics</Link></li>
              <li><Link href="/resources">Resources</Link></li>
            </ul>
          </div>
          <div>
            <h5>Community</h5>
            <ul>
              <li><Link href="/stories">Stories</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/donate">Donate</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h5>Reach us</h5>
            <ul>
              <li><a href="mailto:hello@taamod.org">hello@taamod.org</a></li>
              <li><Link href="/apply">Apply in confidence</Link></li>
              <li><a href="mailto:press@taamod.org">Press &amp; partnerships</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-legal">
          <div>© 5786 · Taamod is a fiscally-sponsored project. All applications are confidential.</div>
          <div>
            <Link href="/privacy">Privacy</Link>
            {' · '}
            <Link href="/terms">Terms</Link>
            {' · '}
            <Link href="/resources#halacha">Halachic guidance</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
