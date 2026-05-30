'use client'

import { useEffect, useState } from 'react'

export default function Nav({ onWaitlist }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#" className="brand">
          <img src="/logo.png" alt="LearnForge logo" className="brand-mark-img" />
          <span className="brand-name">Learn<em>Forge</em></span>
        </a>
        <div className="nav-links">
          <a href="#how">How it works</a>
          <a href="#usecases">Use cases</a>
          <a href="#demos">Demos</a>
          <a href="#compare">Why us</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </div>
        <div className="nav-cta">
          <a href="#" className="btn btn-primary" onClick={onWaitlist}>Join the waitlist</a>
        </div>
      </div>
    </nav>
  )
}
