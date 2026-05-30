import { personas } from '../data.js'

const ICONS = {
  edit: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 14.66V20a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2h5.34" /><polygon points="18 2 22 6 12 16 8 16 8 12 18 2" /></svg>,
  book: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" /><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" /></svg>,
  shield: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 12 11 14 15 10" /></svg>,
}

export default function Personas() {
  return (
    <section className="personas">
      <div className="wrap">
        <div className="section-head center reveal">
          <div className="eyebrow center">/ Who runs it</div>
          <h2>If you can write an email, you can ship a <em>training video</em>.</h2>
          <p>No prompt engineering. No video editing skills. No video crew. A small team can replace a six-figure annual production budget — and prove people actually learned.</p>
        </div>

        <div className="personas-grid reveal-stagger">
          {personas.map((p, i) => (
            <div className="persona" key={i}>
              <div className="persona-icon">{ICONS[p.icon]}</div>
              <div className="persona-role">{p.role}</div>
              <h3>{p.title[0]}<em>{p.title[1]}</em></h3>
              <p>{p.body}</p>
              <ul className="persona-list">
                {p.list.map((li, j) => <li key={j}>{li}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
