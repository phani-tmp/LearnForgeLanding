import { integrations, security } from '../data.js'

export default function Integrations() {
  return (
    <section className="integrations" id="integrations">
      <div className="wrap">
        <div className="section-head center reveal">
          <div className="eyebrow center">/ Integrations & security</div>
          <h2>Plugs into the LMS you already run. <em>Built for the audit.</em></h2>
          <p>Native SCORM, xAPI, and LTI export means LearnForge drops into your stack — and your security team’s checklist is already answered.</p>
        </div>

        <div className="integrations-grid reveal-stagger">
          {integrations.map((it, i) => (
            <div className="integration-chip" key={i}>
              <div className="integration-logo">{it.name.charAt(0)}</div>
              <div>
                <div className="integration-name">{it.name}</div>
                <div className="integration-type">{it.type}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="security-grid reveal-stagger">
          {security.map((s, i) => (
            <div className="security-card" key={i}>
              <div className="security-check">✓</div>
              <h4>{s.title}</h4>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
