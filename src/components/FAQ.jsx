'use client'

import { useState } from 'react'
import { faqs } from '../data.js'

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section className="faq" id="faq">
      <div className="wrap wrap-narrow">
        <div className="section-head center reveal">
          <div className="eyebrow center">/ Questions</div>
          <h2>The things <em>auditors and buyers</em> ask first.</h2>
          <p>Still unsure? Bring your toughest document and we’ll show you, free.</p>
        </div>

        <div className="faq-list reveal">
          {faqs.map((item, i) => (
            <div className={`faq-item${open === i ? ' open' : ''}`} key={i}>
              <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span>{item.q}</span>
                <span className="faq-toggle" aria-hidden="true">{open === i ? '–' : '+'}</span>
              </button>
              <div className="faq-a" style={{ maxHeight: open === i ? '400px' : '0' }}>
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
