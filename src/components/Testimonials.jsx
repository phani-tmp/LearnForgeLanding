import { testimonials } from '../data.js'

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="wrap">
        <div className="section-head center reveal">
          <div className="eyebrow center">/ Why we built it</div>
          <h2>The problems we hear, <em>every week</em>.</h2>
          <p>We’re in private beta, so we won’t put fake names on a page. These are the real pain points compliance, L&amp;D, and academic leaders bring us — the ones LearnForge is built to solve.</p>
        </div>

        <div className="testimonial-grid reveal-stagger">
          {testimonials.map((t, i) => (
            <figure className="testimonial" key={i}>
              <div className="testimonial-quote-mark">“</div>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <span className="testimonial-role">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
