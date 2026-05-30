import { compareRows } from '../data.js'

export default function Compare() {
  return (
    <section className="compare" id="compare">
      <div className="wrap">
        <div className="section-head center reveal">
          <div className="eyebrow center">/ Why we’re built different</div>
          <h2>Other tools were built for <em>marketing</em>.<br />We were built for the <em>audit</em>.</h2>
          <p>The features that matter aren’t avatar selection. They’re the things that keep a compliance officer’s job safe.</p>
        </div>

        <div className="compare-table reveal">
          <div className="compare-header">
            <div className="col-feature">Capability</div>
            <div className="col-them">Generic AI video tools</div>
            <div className="col-us">LearnForge</div>
          </div>

          {compareRows.map((row, i) => (
            <div className="compare-row" key={i}>
              <div className="compare-feature">
                {row.feature}
                <small>{row.small}</small>
              </div>
              <div className="compare-cell">
                {row.them.x ? <span className="cell-x">✕</span> : <span className="cell-text">{row.them.text}</span>}
              </div>
              <div className="compare-cell col-us">
                <span className="cell-check">✓</span> <span className="cell-text">{row.us}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
