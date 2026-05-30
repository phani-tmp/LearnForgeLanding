'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Arrow } from '../icons.jsx'

const TABS = [
  { id: 'upload', num: '01', label: 'Upload' },
  { id: 'structure', num: '02', label: 'Review structure' },
  { id: 'generate', num: '03', label: 'Generate' },
  { id: 'refine', num: '04', label: 'Chat to refine' },
]

const CHAT_PHRASE = '"In this clip, simplify the airflow explanation and add the step from §5.3.4."'

function Feature({ children }) {
  return <li><span className="check"><Check /></span> {children}</li>
}

export default function HowItWorks() {
  const [active, setActive] = useState('upload')
  const [auto, setAuto] = useState(true)
  const [typed, setTyped] = useState('')
  const typeTimer = useRef(null)

  // Auto-advance once through the tabs, then stop.
  useEffect(() => {
    if (!auto) return
    let idx = TABS.findIndex((t) => t.id === active)
    const interval = setInterval(() => {
      idx = (idx + 1) % TABS.length
      setActive(TABS[idx].id)
      if (idx === 0) {
        clearInterval(interval)
        setAuto(false)
      }
    }, 4200)
    return () => clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto])

  // Typing animation for the chat box on the refine tab.
  useEffect(() => {
    if (active !== 'refine') return
    clearTimeout(typeTimer.current)
    setTyped('')
    let i = 0
    const type = () => {
      if (i <= CHAT_PHRASE.length) {
        setTyped(CHAT_PHRASE.slice(0, i))
        i++
        typeTimer.current = setTimeout(type, 32)
      }
    }
    type()
    return () => clearTimeout(typeTimer.current)
  }, [active])

  const selectTab = (id) => {
    setAuto(false)
    setActive(id)
  }

  return (
    <section className="how" id="how">
      <div className="wrap">
        <div className="section-head center reveal">
          <div className="eyebrow center">/ The workflow</div>
          <h2>Document in. <em>Audit-ready video</em> out.</h2>
          <p>Upload your source, review the auto-built structure, hit generate, then chat with any clip to change it — re-rendering only that clip. Built for education and compliance, where every word has to be right. It’s that simple.</p>
        </div>

        <div className="tabs-nav reveal">
          {TABS.map((tab) => (
            <button key={tab.id} className={`tab-btn${active === tab.id ? ' active' : ''}`} onClick={() => selectTab(tab.id)}>
              <span className="tab-btn-num">{tab.num}</span> {tab.label}
            </button>
          ))}
        </div>

        <div className="tab-panels">
          {/* 01 — Upload */}
          <div className={`tab-panel${active === 'upload' ? ' active' : ''}`}>
            <div className="tab-text">
              <h3>Upload your <em>source</em></h3>
              <p>Course material, lecture slides, SOPs, regulations, policies, even a pitch deck. Anything that lives in PDF, DOCX, PPTX, Markdown, HTML, or a URL.</p>
              <ul className="tab-features">
                <Feature>PDF, DOCX, PPTX, HTML, Markdown, URLs</Feature>
                <Feature>Multi-doc bundles — link a guidance to its SOPs</Feature>
                <Feature>Auto-detected chapter structure</Feature>
                <Feature>Confidential — your docs never train our models</Feature>
              </ul>
            </div>
            <div className="tab-visual tv-upload">
              <div className="upload-area">
                <div className="upload-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 16V4M5 11l7-7 7 7M5 20h14" /></svg>
                </div>
                <div className="upload-text">
                  <strong>Drop your document</strong>
                  <span>or click to browse</span>
                </div>
              </div>
              <div className="uploaded-files">
                <div className="file-row">
                  <div className="file-icon">PDF</div>
                  <div className="file-name">SOP-2847-A_Sterile_Fill.pdf</div>
                  <div className="file-status">✓ Parsed · 24 pages</div>
                </div>
                <div className="file-row">
                  <div className="file-icon">PPT</div>
                  <div className="file-name">Module_1_Lecture.pptx</div>
                  <div className="file-status">✓ Parsed · 32 slides</div>
                </div>
              </div>
            </div>
          </div>

          {/* 02 — Review structure */}
          <div className={`tab-panel${active === 'structure' ? ' active' : ''}`}>
            <div className="tab-text">
              <h3>Review the <em>structure &amp; learning objectives</em></h3>
              <p>Before anything renders, you get a clean outline — chapters, learning objectives, and every key point pulled straight from your document, each tagged to its source. Review and tweak it first, so the video is right by design.</p>
              <ul className="tab-features">
                <Feature>Auto-extracted learning objectives</Feature>
                <Feature>Chaptered outline you can reorder</Feature>
                <Feature>Clause-level source citation on every point</Feature>
                <Feature>Approve the structure before you generate</Feature>
              </ul>
            </div>
            <div className="tab-visual tv-generate">
              {[
                ['01', 'Learning objective: state the Grade A airflow requirement and how it’s measured.', '§4.2.1'],
                ['02', 'Grade A airflow must exceed 0.45 m/s at fill height, measured at four points.', '§4.2.1'],
                ['03', 'Particle alarms trigger at 3,520 particles ≥0.5 µm/m³ during continuous monitoring.', '§4.2.2'],
                ['04', 'Operators entering Grade A zones must complete qualified gowning verification annually.', '§5.3.4'],
              ].map(([num, text, cite]) => (
                <div className="script-line" key={num}>
                  <span className="script-num">{num}</span>
                  <span className="script-text">{text}</span>
                  <span className="script-cite">{cite}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 03 — Generate */}
          <div className={`tab-panel${active === 'generate' ? ' active' : ''}`}>
            <div className="tab-text">
              <h3>Click generate, get your <em>video</em></h3>
              <p>The engine narrates and animates each point — diagrams, figures, and on-screen text rendered faithfully from your source. Out comes a chaptered, quiz-embedded, LMS-ready video. No timeline, no editing suite.</p>
              <ul className="tab-features">
                <Feature>Animated, source-accurate explanations</Feature>
                <Feature>In-video knowledge checks, auto-placed</Feature>
                <Feature>50+ languages &amp; natural voices</Feature>
                <Feature>SCORM / xAPI / MP4 — ready for any LMS</Feature>
              </ul>
            </div>
            <div className="tab-visual tv-render">
              <div className="video-stage">
                <div className="video-meta-top">
                  <span className="video-chip"><span className="video-chip-dot"></span> Rendering · Chapter 3 of 7</span>
                  <span className="video-timecode">02:18 / 08:47</span>
                </div>
                <div className="video-center">
                  <div className="video-avatar">L</div>
                </div>
                <div className="video-caption-wrap">
                  <div className="video-caption">
                    Operators entering Grade A zones must complete gowning verification annually.
                    <span className="cite-pill">§5.3.4</span>
                  </div>
                  <div className="video-progress">
                    <span className="video-timecode">2:18</span>
                    <div className="video-progress-bar"><div className="video-progress-fill"></div></div>
                    <span className="video-timecode">8:47</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 04 — Chat to refine */}
          <div className={`tab-panel${active === 'refine' ? ' active' : ''}`}>
            <div className="tab-text">
              <h3>Chat with <em>any clip</em> to change it</h3>
              <p>Don’t like a clip? Just select it and tell the agent what to change. It re-renders <strong>only that clip</strong> — never the whole video — in seconds. Your source stays the single point of truth, and every change is logged.</p>
              <ul className="tab-features">
                <Feature>Per-clip changes — the rest stays untouched</Feature>
                <Feature>Re-renders only that clip, in seconds</Feature>
                <Feature>SME approval gates, fully audit-trailed</Feature>
                <Feature>Source-doc changes auto-flagged for re-render</Feature>
              </ul>
            </div>
            <div className="tab-visual tv-edit">
              <div className="edit-row"><span className="edit-time">00:00</span><span className="edit-scene">Intro · Why sterility matters</span><span>§1.1</span></div>
              <div className="edit-row"><span className="edit-time">00:42</span><span className="edit-scene">Grade A airflow definition</span><span>§4.2.1</span></div>
              <div className="edit-row selected"><span className="edit-time">01:24</span><span className="edit-scene">Operator gowning procedure</span><span>§5.3</span></div>
              <div className="edit-row"><span className="edit-time">02:18</span><span className="edit-scene">Knowledge check · 4 questions</span><span>QUIZ</span></div>
              <div className="voice-input">
                <div className="mic-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" /></svg>
                </div>
                <div className="voice-input-text"><span>{typed}</span><span className="typed-cursor"></span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
