'use client'

import { useEffect, useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import Nav from './Nav.jsx'
import Hero from './Hero.jsx'
import TrustMarquee from './TrustMarquee.jsx'
import Stats from './Stats.jsx'
import Features from './Features.jsx'
import HowItWorks from './HowItWorks.jsx'
import UseCases from './UseCases.jsx'
import Demos from './Demos.jsx'
import Compare from './Compare.jsx'
import Testimonials from './Testimonials.jsx'
import Integrations from './Integrations.jsx'
import Personas from './Personas.jsx'
import FAQ from './FAQ.jsx'
import FinalCTA from './FinalCTA.jsx'
import Footer from './Footer.jsx'
import WaitlistModal from './WaitlistModal.jsx'

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false)
  useScrollReveal()

  const openWaitlist = (e) => {
    if (e) e.preventDefault()
    setModalOpen(true)
  }

  // Smooth anchor scrolling with sticky-nav offset.
  useEffect(() => {
    const handler = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const href = a.getAttribute('href')
      if (href.length <= 1) return
      const target = document.querySelector(href)
      if (target) {
        e.preventDefault()
        const top = target.getBoundingClientRect().top + window.scrollY - 64
        window.scrollTo({ top, behavior: 'smooth' })
      }
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [])

  // Magnetic primary buttons.
  useEffect(() => {
    const btns = document.querySelectorAll('.btn-primary')
    const onMove = (e) => {
      const btn = e.currentTarget
      const rect = btn.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      btn.style.transform = `translate(${x * 0.12}px, ${y * 0.18}px)`
    }
    const onLeave = (e) => { e.currentTarget.style.transform = '' }
    btns.forEach((b) => { b.addEventListener('mousemove', onMove); b.addEventListener('mouseleave', onLeave) })
    return () => btns.forEach((b) => { b.removeEventListener('mousemove', onMove); b.removeEventListener('mouseleave', onLeave) })
  })

  return (
    <>
      <Nav onWaitlist={openWaitlist} />
      <Hero onWaitlist={openWaitlist} />
      <TrustMarquee />
      <Stats />
      <Features />
      <Demos />
      <HowItWorks />
      <UseCases />
      <Compare />
      <Testimonials />
      <Integrations />
      <Personas />
      <FAQ />
      <FinalCTA onWaitlist={openWaitlist} />
      <Footer />
      <WaitlistModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
