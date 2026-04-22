'use client'

import { useState } from 'react'

// ─────────────────────────────────────────────────────────────────────────────
// PAYMENT INTEGRATION — choose one of these three options and follow the steps:
//
// OPTION A · Zeffy (recommended for new nonprofits — 0% platform fee)
//   1. Create account at zeffy.com and connect your 501(c)(3) or fiscal sponsor
//   2. Create a donation form, copy your form ID
//   3. Set NEXT_PUBLIC_ZEFFY_FORM_ID in your .env.local
//   4. Uncomment the ZeffyOption component and remove the placeholder button
//   → Embed style: <iframe src="https://www.zeffy.com/embed/donation-form/FORM_ID" />
//   → Or redirect: window.open('https://www.zeffy.com/donation-form/FORM_ID', '_blank')
//
// OPTION B · Donorbox (polished embed, 1.5% platform fee + Stripe fees)
//   1. Create account at donorbox.org, set up your campaign
//   2. Copy the campaign URL slug
//   3. Set NEXT_PUBLIC_DONORBOX_CAMPAIGN in your .env.local
//   4. Uncomment the DonorboxOption component
//   → Embed: <script src="https://donorbox.org/widget.js"> + <iframe>
//   → Or redirect to donorbox.org/CAMPAIGN_SLUG
//
// OPTION C · Stripe (maximum design control, ~2.9% + 30¢ per transaction)
//   1. npm install @stripe/stripe-js
//   2. Create a Stripe account, set up a Payment Link or implement Checkout
//   3. Set NEXT_PUBLIC_STRIPE_KEY and STRIPE_SECRET_KEY in your .env.local
//   4. Create /app/api/create-checkout-session/route.ts for the server action
//   5. Use stripe.redirectToCheckout({ sessionId }) or a Payment Link URL
//   → Recurring: use Stripe's subscription products for monthly giving
// ─────────────────────────────────────────────────────────────────────────────

const PRESET_AMOUNTS = [180, 360, 1000, 1800, 5400, 12000]

export function DonateWidget() {
  const [amount, setAmount] = useState(1000)
  const [frequency, setFrequency] = useState<'once' | 'monthly'>('once')

  const handleGive = () => {
    // TODO: replace this alert with your chosen payment integration (see comments above)
    alert(`Donation of $${amount.toLocaleString()} (${frequency}) — connect your payment processor to go live.`)
  }

  return (
    <div style={{ background: 'var(--cream)', padding: 40, border: '1px solid var(--paper-3)', borderRadius: 'var(--radius-lg)' }}>
      <div className="eyebrow">Give</div>
      <h3 style={{ fontFamily: 'var(--serif)', fontSize: 30, fontWeight: 400, margin: '10px 0 28px' }}>Choose an amount</h3>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 20 }}>
        {PRESET_AMOUNTS.map(a => (
          <button
            key={a}
            onClick={() => setAmount(a)}
            style={{
              padding: '16px 10px',
              background: amount === a ? 'var(--ink)' : 'var(--paper)',
              color: amount === a ? 'var(--cream)' : 'var(--ink)',
              border: '1px solid ' + (amount === a ? 'var(--ink)' : 'var(--paper-3)'),
              borderRadius: 4, fontFamily: 'var(--serif)', fontSize: 18, cursor: 'pointer',
              transition: 'all .15s',
            }}
          >
            ${a.toLocaleString()}
          </button>
        ))}
      </div>

      <div className="form-field">
        <label>Or a custom amount</label>
        <input
          type="number"
          value={amount}
          onChange={e => setAmount(Math.max(0, +e.target.value || 0))}
          min={1}
        />
      </div>

      <div className="form-field">
        <label>Give</label>
        <div className="radio-group">
          <div
            className={'radio-opt ' + (frequency === 'once' ? 'selected' : '')}
            onClick={() => setFrequency('once')}
          >
            <span className="dot" />
            <div>
              <div style={{ fontWeight: 500 }}>One time</div>
              <div style={{ fontSize: 13, color: 'var(--ink-3)' }}>A single gift</div>
            </div>
          </div>
          <div
            className={'radio-opt ' + (frequency === 'monthly' ? 'selected' : '')}
            onClick={() => setFrequency('monthly')}
          >
            <span className="dot" />
            <div>
              <div style={{ fontWeight: 500 }}>Monthly</div>
              <div style={{ fontSize: 13, color: 'var(--ink-3)' }}>${Math.round(amount / 12).toLocaleString()}/mo — becomes a recurring chesed</div>
            </div>
          </div>
        </div>
      </div>

      <button className="btn btn-clay btn-full" style={{ fontSize: 16, padding: '18px' }} onClick={handleGive}>
        Give ${amount.toLocaleString()} <span className="btn-arrow">→</span>
      </button>

      <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 14, textAlign: 'center', fontStyle: 'italic' }}>
        Tax-deductible · EIN available on request · Fiscally sponsored by The Orah Foundation
      </div>
    </div>
  )
}
