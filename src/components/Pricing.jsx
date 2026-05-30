import { pricing } from '../data.js'
import { Check, Arrow } from '../icons.jsx'

export default function Pricing({ onWaitlist }) {
  return (
    <section className="pricing" id="pricing">
      <div className="wrap">
        <div className="section-head center reveal">
          <div className="eyebrow center">/ Pricing</div>
          <h2>Flat seats. <em>No per-second surprises.</em></h2>
          <p>Generic tools meter you by the second of video. We price by seat, so your bill doesn’t punish you for shipping more training.</p>
        </div>

        <div className="pricing-grid reveal-stagger">
          {pricing.map((tier, i) => (
            <div className={`price-card${tier.featured ? ' featured' : ''}`} key={i}>
              {tier.featured && <div className="price-badge">Most popular</div>}
              <div className="price-name">{tier.name}</div>
              <div className="price-tagline">{tier.tagline}</div>
              <div className="price-amount">{tier.price}</div>
              <div className="price-period">{tier.period}</div>
              <a href="#" className={`btn ${tier.featured ? 'btn-primary' : 'btn-ghost'} btn-large price-cta`} onClick={onWaitlist}>
                {tier.cta}<Arrow />
              </a>
              <ul className="price-features">
                {tier.features.map((f, j) => (
                  <li key={j}><span className="price-check"><Check /></span>{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="pricing-foot">All plans include source-linked citations, the faithful-to-source guarantee, and your data never training our models.</p>
      </div>
    </section>
  )
}
