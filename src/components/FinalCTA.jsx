'use client'

import { Arrow } from '../icons.jsx'

export default function FinalCTA({ onWaitlist }) {
  return (
    <section className="final-cta" id="start">
      <div className="wrap">
        <div className="final-cta-inner reveal">
          <div className="eyebrow center">/ Start now</div>
          <h2>See it on <em>your own document</em>.</h2>
          <p>Bring a real SOP, policy, or course module. We’ll turn it into a cited, chaptered video so you can judge the output for yourself — free, no card required.</p>
          <div className="hero-cta">
            <a href="#" className="btn btn-primary btn-large" onClick={onWaitlist}>
              Convert my first SOP — free<Arrow />
            </a>
            <a href="#" className="btn btn-ghost btn-large" onClick={onWaitlist}>Talk to the founders</a>
          </div>
        </div>
      </div>
    </section>
  )
}
