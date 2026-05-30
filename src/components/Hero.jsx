'use client'

import { useRef, useState } from 'react'
import { Arrow, ArrowTiny, Play } from '../icons.jsx'

// Drop your engine-generated demo at public/demos/hero.mp4 and it plays here.
// Until then, the animated mock below shows automatically.
const HERO_VIDEO = '/demos/hero.mp4'

export default function Hero({ onWaitlist }) {
  const heroRef = useRef(null)
  const blobRef = useRef(null)
  const [videoOk, setVideoOk] = useState(true)

  const onMouseMove = (e) => {
    const hero = heroRef.current
    const blob = blobRef.current
    if (!hero || !blob) return
    const rect = hero.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    blob.style.transform = `translate(calc(${x}px - 50%), calc(${y}px - 50%))`
  }

  return (
    <section className="hero" ref={heroRef} onMouseMove={onMouseMove}>
      <div className="hero-bg"></div>
      <div className="hero-blob" ref={blobRef}></div>
      <div className="wrap">
        <div className="hero-inner">
          <a href="#" className="hero-badge fade-in" onClick={onWaitlist}>
            <span className="hero-badge-tag">NEW</span>
            In-video checks that prove people actually paid attention
            <ArrowTiny />
          </a>

          <h1 className="fade-in delay-1">
            Turn any document into training<br />
            that <span className="accent-line">proves people learned it</span>.
          </h1>

          <p className="hero-sub fade-in delay-2">
            LearnForge converts SOPs, regulations, policies, and course material into interactive video with{' '}
            <strong>in-video quizzes and an audit trail</strong> — so you can prove who participated, what they
            understood, and that every required point was covered. <strong>For regulated industries and online education.</strong>
          </p>

          <div className="hero-cta fade-in delay-3">
            <a href="#" className="btn btn-primary btn-large" onClick={onWaitlist}>
              Turn your first document into training — free
              <Arrow />
            </a>
            <a href="#demos" className="btn btn-ghost btn-large">
              <Play /> Watch 90-sec demo
            </a>
          </div>

          <div className="hero-microcopy fade-in delay-4">
            <span><span className="check-tick">✓</span> No credit card</span>
            <span><span className="check-tick">✓</span> Proof of completion built in</span>
            <span><span className="check-tick">✓</span> Plugs into your LMS</span>
          </div>

          <div className="hero-rating fade-in delay-4">
            <div className="hero-stars" aria-hidden="true">★★★★★</div>
            <span>Trusted by compliance &amp; L&amp;D teams in regulated industries</span>
          </div>
        </div>

        <div className="hero-visual-wrap fade-in delay-4">
          <div className="hero-visual">
            <div className="source-panel">
              <div className="panel-tab">
                <div className="panel-tab-title">
                  <svg className="panel-tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
                  </svg>
                  Source URL
                </div>
                <span className="panel-tab-meta">learnforge.com · live site</span>
              </div>
              <div className="source-doc">
                <h4>Turn our website into a video</h4>
                <p className="source-prompt">
                  <span className="source-prompt-label">Prompt</span>
                  “Turn the <span className="highlight">LearnForge homepage<span className="citation-mark">URL</span></span> into a short explainer — cover what we do, who it’s for, and how it works.”
                </p>
                <p>The engine reads the live page and pulls the key points:</p>
                <p><span className="highlight">Turn any document into training that proves people learned it<span className="citation-mark">§hero</span></span></p>
                <p><span className="highlight">In-video quizzes + an audit trail for regulated industries<span className="citation-mark">§features</span></span></p>
                <p><span className="highlight">30-page PDF → draft video in ~30 minutes<span className="citation-mark">§stats</span></span></p>
              </div>
            </div>

            <div className="output-panel">
              <div className="output-tabs">
                <div className="output-tab active">Video</div>
                <div className="output-tab">Script</div>
                <div className="output-tab">Quiz</div>
                <div className="output-tab">SCORM</div>
              </div>
              {videoOk ? (
                <div className="video-stage video-stage--real">
                  <video
                    className="hero-real-video"
                    src={HERO_VIDEO}
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                    preload="metadata"
                    onError={() => setVideoOk(false)}
                  />
                </div>
              ) : (
                <div className="video-stage">
                  <div className="video-meta-top">
                    <span className="video-chip"><span className="video-chip-dot"></span> Chapter 2 of 7</span>
                    <span className="video-timecode">00:01:24 / 08:47</span>
                  </div>
                  <div className="video-center">
                    <div className="video-avatar">L</div>
                  </div>
                  <div className="video-caption-wrap">
                    <div className="video-caption">
                      Grade A airflow must exceed 0.45 m/s at fill height, measured at four points.
                      <span className="cite-pill">§4.2.1</span>
                    </div>
                    <div className="video-progress">
                      <span className="video-timecode">1:24</span>
                      <div className="video-progress-bar"><div className="video-progress-fill"></div></div>
                      <span className="video-timecode">8:47</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
