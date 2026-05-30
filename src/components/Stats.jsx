'use client'

import { useEffect, useRef } from 'react'
import { stats } from '../data.js'

function Stat({ stat, index }) {
  const ref = useRef(null)
  const numRef = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          el.classList.add('in-view')
          const duration = 1400
          const start = performance.now()
          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            if (numRef.current) numRef.current.textContent = (stat.target * eased).toFixed(stat.decimals)
            if (progress < 1) requestAnimationFrame(step)
            else if (numRef.current) numRef.current.textContent = stat.target.toFixed(stat.decimals)
          }
          requestAnimationFrame(step)
          observer.unobserve(el)
        })
      },
      { threshold: 0.4 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [stat])

  return (
    <div className="stat" ref={ref}>
      <span className="stat-index">/ 0{index + 1}</span>
      <div className="stat-number">
        <span className="num-value" ref={numRef}>0</span>
        <span className="unit">{stat.unit}</span>
      </div>
      <div className="stat-label">{stat.label}</div>
      <div className="stat-bar"><div className="stat-bar-fill" style={{ '--bar-width': `${stat.bar}%` }}></div></div>
    </div>
  )
}

export default function Stats() {
  return (
    <section className="stats">
      <div className="wrap">
        <div className="stats-headline reveal">
          <div className="eyebrow center">/ By the numbers</div>
          <h2>Other AI video tools ship <em>plausible</em> training.<br />LearnForge ships <em>defensible</em> training.</h2>
        </div>
        <div className="stats-grid reveal-stagger">
          {stats.map((stat, i) => <Stat key={i} stat={stat} index={i} />)}
        </div>
      </div>
    </section>
  )
}
