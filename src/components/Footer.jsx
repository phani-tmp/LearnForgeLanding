const COLUMNS = [
  { title: 'Product', links: ['How it works', 'Use cases', 'Demo library', 'SCORM export', 'Roadmap'] },
  { title: 'Industries', links: ['Online Education & Higher Ed', 'Pharma & Biotech', 'Medical Device & Healthcare', 'Financial Services', 'Government & Workforce'] },
  { title: 'Standards', links: ['RSI / Title IV', '21 CFR Part 11', 'SOC 2 Type II', 'Section 508 / WCAG', 'Security portal'] },
  { title: 'Company', links: ['About', 'Customer stories', 'Pricing', 'Contact sales', 'Book a demo'] },
]

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-col foot-brand-col">
            <a href="#" className="brand">
              <img src="/logo.png" alt="LearnForge logo" className="brand-mark-img" />
              <span className="brand-name">Learn<em>Forge</em></span>
            </a>
            <p>Compliance-grade training video, generated from your documents. Built for regulated industries that can’t afford a wrong word.</p>
          </div>
          {COLUMNS.map((col) => (
            <div className="foot-col" key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((link) => <li key={link}><a href="#">{link}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} LearnForge, Inc. · Forged in Maryland</span>
          <span>Built for the audit, not the ad</span>
        </div>
      </div>
    </footer>
  )
}
