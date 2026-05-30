import { useEffect } from 'react'

// Adds `in-view` to any .reveal / .reveal-stagger element when it scrolls into view.
export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    )

    document.querySelectorAll('.reveal, .reveal-stagger').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
