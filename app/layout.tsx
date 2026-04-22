import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: { template: '%s — Taamod', default: 'Taamod — Fund your future family' },
  description:
    'Taamod helps single frum women fund egg-freezing — quietly, without judgment, and in a way that respects both your halachic questions and your parnassah.',
  openGraph: {
    siteName: 'Taamod',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
