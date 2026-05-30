import { trustItems } from '../data.js'

export default function TrustMarquee() {
  // Duplicate the list for a seamless looping marquee.
  const items = [...trustItems, ...trustItems]
  return (
    <section className="trust">
      <div className="wrap">
        <div className="trust-label">Built to the standards your auditors and accreditors already read</div>
      </div>
      <div className="marquee">
        <div className="marquee-track">
          {items.map((item, i) => (
            <div className="trust-item" key={i}>
              <span className="trust-item-icon">{item.icon}</span> {item.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
