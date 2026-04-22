'use client'

import { useState } from 'react'

const faqs = [
  { q: 'Is this halachically permitted?',
    a: 'The short answer: a significant majority of contemporary poskim have ruled that egg-freezing for a single woman is permitted — often encouraged — when done with proper modesty protocols and through a qualified medical team. The longer answer depends on your poseik, your clinic, and the specifics of your case. We connect you with poskim who have spent serious time on this and can answer your shailos directly.' },
  { q: 'Will anyone find out I did this?',
    a: 'Only if you tell them. We do not share names with clinics beyond what is required for billing (and even there, we pay directly to avoid it going through you). We do not have a public list of recipients. Your madricha is bound by strict confidentiality. The women on our board often do not know who is a current recipient.' },
  { q: 'Do I have to be in shidduchim to apply?',
    a: 'We primarily fund women who are single and hoping to marry. That said, the process is private enough that we do not verify your shidduch status. If you are a frum single woman who wants to preserve her fertility, you are welcome to apply.' },
  { q: 'What if I am not frum, or less frum than I once was?',
    a: 'We were founded by and for frum women, and our tone reflects that. But our funding is not contingent on your level of observance. If our approach resonates with you and you want our support, apply. We will not judge where you are; that is not our parsha.' },
  { q: 'How much does this really cost without a grant?',
    a: 'A single egg-freezing cycle, done well in the US, typically runs $12,000–$18,000 all in — consultation, medications (often $4,000–$6,000 alone), monitoring, retrieval, and first-year storage. Prices in Israel and the UK vary. We cover up to $12,000, which at most partner clinics covers a full cycle.' },
  { q: 'How many eggs will I actually get?',
    a: 'It depends heavily on age, AMH levels, and individual response. The rough averages: under 35, you might retrieve 15–20 eggs in a strong cycle; 35–38, often 10–15; over 38, frequently 5–10. Your RE will give you a realistic estimate from your initial labs. Some women freeze twice.' },
  { q: 'What if I get married soon after freezing?',
    a: 'Mazel tov! That is the hoped-for outcome. The eggs stay frozen, and most couples do not need to use them — they try naturally first. If and when they are needed, your clinic and poseik can guide you on the halachic considerations of using them with your husband.' },
  { q: 'Is there an age limit to apply?',
    a: 'We fund women 25–42. Younger women typically need to demonstrate medical reason (family history of early menopause, relevant diagnosis). Women over 42 are welcome to apply; we look at each case individually, with honest conversation about what freezing can and cannot do at that stage.' },
  { q: 'Where does the money come from?',
    a: 'Individual donors — mostly frum women, many of them alumnae. A handful of foundations. We are fiscally sponsored by a 501(c)(3), so US donations are tax-deductible. We publish a yearly summary of funds in and funds out to our donor list.' },
  { q: 'What if I am approved but not ready to start?',
    a: 'Take your time. An approval is good for eighteen months. We have recipients who waited a full year before scheduling a retrieval. No pressure from us, ever.' },
]

function FaqItem({ q, a, open, onClick }: { q: string; a: string; open: boolean; onClick: () => void }) {
  return (
    <div className={'faq-item ' + (open ? 'open' : '')}>
      <button className="faq-q" onClick={onClick}>
        <span>{q}</span>
        <span className="faq-icon">
          <svg width="16" height="16" viewBox="0 0 16 16">
            <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      <div className="faq-a"><div style={{ maxWidth: 720 }}>{a}</div></div>
    </div>
  )
}

export function FaqList() {
  const [open, setOpen] = useState(0)
  return (
    <div>
      {faqs.map((f, i) => (
        <FaqItem key={i} {...f} open={open === i} onClick={() => setOpen(open === i ? -1 : i)} />
      ))}
    </div>
  )
}
