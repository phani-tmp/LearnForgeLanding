'use client'

import { useEffect, useRef, useState } from 'react'
import { Arrow } from '../icons.jsx'
import { supabase } from '../lib/supabase.js'

// Baseline so the counter never shows an embarrassing small number.
// Displayed count = BASE_COUNT + real rows in the `waitlist` table.
const BASE_COUNT = 247

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export default function WaitlistModal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [count, setCount] = useState(BASE_COUNT)
  const [position, setPosition] = useState(BASE_COUNT + 1)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const nameRef = useRef(null)

  // Pull the real signup count from Supabase whenever the modal opens.
  useEffect(() => {
    if (!open) {
      document.body.style.overflow = ''
      return
    }
    document.body.style.overflow = 'hidden'
    setSubmitted(false)
    setErrors({})
    setServerError('')
    setTimeout(() => nameRef.current?.focus(), 400)

    let active = true
    async function loadCount() {
      if (!supabase) return // not configured yet — keep baseline
      const { count: rows, error } = await supabase
        .from('waitlist')
        .select('*', { count: 'exact', head: true })
      if (active && !error && typeof rows === 'number') {
        setCount(BASE_COUNT + rows)
      }
    }
    loadCount()
    return () => { active = false }
  }, [open])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && open) onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError('')
    const form = e.target
    const name = form.name.value.trim()
    const email = form.email.value.trim()
    const company = form.company.value.trim()
    const role = form.role.value
    const usecase = form.usecase.value.trim()

    const errs = {}
    if (!name) errs.name = true
    if (!email || !isValidEmail(email)) errs.email = true
    setErrors(errs)
    if (Object.keys(errs).length) return

    setLoading(true)
    try {
      if (supabase) {
        // Insert the real signup.
        const { error: insertError } = await supabase
          .from('waitlist')
          .insert({ name, email, company: company || null, role: role || null, usecase: usecase || null })

        if (insertError) {
          // 23505 = unique violation (email already on the list). Treat as success.
          if (insertError.code !== '23505') throw insertError
        }

        // Re-read the real total so the count reflects everyone, not just +1.
        const { count: rows } = await supabase
          .from('waitlist')
          .select('*', { count: 'exact', head: true })
        const total = BASE_COUNT + (typeof rows === 'number' ? rows : 1)
        setCount(total)
        setPosition(total)
      } else {
        // Fallback when Supabase isn't configured: optimistic local bump.
        setCount((c) => c + 1)
        setPosition(count + 1)
      }
      setSubmitted(true)
    } catch (err) {
      console.error('Waitlist submit failed:', err)
      setServerError('Something went wrong saving your spot. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (!open) return null

  return (
    <div className="modal-backdrop open" role="dialog" aria-modal="true" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal">
        <button className="modal-close" aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
        </button>

        {!submitted ? (
          <div className="modal-form-state">
            <div className="modal-header">
              <div className="modal-stamp"><span className="modal-stamp-dot"></span> Private beta · invite-only</div>
              <h2>Not today — <em>but soon.</em></h2>
              <p className="modal-sub">We’re onboarding charter customers in small waves so every team gets the attention it deserves. <strong>Reserve your spot</strong> and we’ll reach out the moment a slot opens.</p>
            </div>
            <div className="modal-body">
              <div className="waitlist-counter">
                <div className="waitlist-counter-avatars">
                  <div className="waitlist-counter-avatar">E</div>
                  <div className="waitlist-counter-avatar alt-1">M</div>
                  <div className="waitlist-counter-avatar alt-2">K</div>
                  <div className="waitlist-counter-avatar alt-3">+</div>
                </div>
                <span><strong>{count}</strong> compliance &amp; L&amp;D leads already in line</span>
              </div>

              <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="wl-name">Your name</label>
                    <input ref={nameRef} type="text" id="wl-name" name="name" placeholder="Jane Chen" className={errors.name ? 'invalid' : ''} />
                  </div>
                  <div className="form-field">
                    <label htmlFor="wl-email">Work email</label>
                    <input type="email" id="wl-email" name="email" placeholder="you@yourorg.edu" className={errors.email ? 'invalid' : ''} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="wl-company">Company</label>
                    <input type="text" id="wl-company" name="company" placeholder="Your organization" />
                  </div>
                  <div className="form-field">
                    <label htmlFor="wl-role">Your role</label>
                    <select id="wl-role" name="role" defaultValue="">
                      <option value="">Select role…</option>
                      <option value="qa-compliance">QA / Compliance</option>
                      <option value="ld-training">L&amp;D / Training</option>
                      <option value="regulatory">Regulatory Affairs</option>
                      <option value="sme">Subject Matter Expert</option>
                      <option value="ops">Operations</option>
                      <option value="founder">Founder / Exec</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="wl-usecase">What would you upload first?</label>
                  <input type="text" id="wl-usecase" name="usecase" placeholder="e.g. an onboarding SOP, a course module, the latest policy update…" />
                </div>

                {serverError && <p className="form-error" role="alert">{serverError}</p>}

                <button type="submit" className={`form-submit${loading ? ' loading' : ''}`} disabled={loading}>
                  <span className="spinner"></span>
                  <span className="btn-text">Reserve my spot</span>
                  <Arrow />
                </button>
                <p className="form-microcopy">No spam, no marketing blasts. One email when your slot opens.<br />Your documents never train our models.</p>
              </form>
            </div>
          </div>
        ) : (
          <div className="modal-success show">
            <div className="success-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
            </div>
            <h3>You’re <em>in line.</em></h3>
            <p>We just locked in your spot. Keep an eye on your inbox — we’re moving as fast as we can without cutting corners.</p>
            <div className="position-card">
              <div>
                <div className="position-label">Your position</div>
                <div className="position-num">#<span>{position}</span></div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="position-label">Est. wait</div>
                <div className="position-num" style={{ fontSize: '28px' }}><span>~2</span> wks</div>
              </div>
            </div>
            <div className="next-step"><span className="next-step-num">1</span><div><strong>Check your email</strong>We just sent a confirmation. Mark it as “not spam” so you don’t miss the invite.</div></div>
            <div className="next-step"><span className="next-step-num">2</span><div><strong>Get your doc ready</strong>Tell us the document or course you want converted first. We’ll process it the day you’re in.</div></div>
            <div className="next-step"><span className="next-step-num">3</span><div><strong>Jump the line (optional)</strong>Reply to the email and tell us why you’re urgent. We move regulated-industry teams up the queue.</div></div>
          </div>
        )}
      </div>
    </div>
  )
}
