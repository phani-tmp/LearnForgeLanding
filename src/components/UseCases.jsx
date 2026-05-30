'use client'

import { useCases } from '../data.js'

function UseCase({ uc }) {
  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    e.currentTarget.style.setProperty('--mx', `${x}%`)
    e.currentTarget.style.setProperty('--my', `${y}%`)
  }
  return (
    <div className="usecase" onMouseMove={onMove}>
      <div className="usecase-flow">
        <span className="from">{uc.from}</span>
        <span className="arrow-mini"></span>
        <span className="to">{uc.to}</span>
      </div>
      <h3>{uc.title[0]}<em>{uc.title[1]}</em></h3>
      <p>{uc.body}</p>
      <div className="usecase-meta">
        <span className="industry">{uc.industry}</span>
        <span className="time">{uc.time}</span>
      </div>
    </div>
  )
}

export default function UseCases() {
  return (
    <section className="usecases" id="usecases">
      <div className="wrap">
        <div className="section-head reveal">
          <div className="eyebrow">/ What it makes</div>
          <h2>If people <em>have to learn it</em>, LearnForge proves they did.</h2>
          <p>Compliance training, online courses, onboarding, certifications — if the source is a document and the audience needs to remember it (and prove it), LearnForge has a template for it.</p>
        </div>
        <div className="usecases-grid reveal-stagger">
          {useCases.map((uc, i) => <UseCase key={i} uc={uc} />)}
        </div>
      </div>
    </section>
  )
}
