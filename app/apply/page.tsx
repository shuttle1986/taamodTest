import type { Metadata } from 'next'
import { ApplyForm } from './ApplyForm'

export const metadata: Metadata = {
  title: 'Apply — Confidential',
  description: 'Apply for a Taamod grant. Confidential, takes about twenty minutes. Reviewed within 14 days.',
}

export default function ApplyPage() {
  return (
    <main className="page-enter">
      <section className="section">
        <div className="wrap-narrow">
          <ApplyForm />
        </div>
      </section>
    </main>
  )
}
