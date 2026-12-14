'use client'

import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { useScrollReduced } from './ScrollEffects'

const sections = ['Hero', 'Projects', 'About', 'Skills', 'Experience', 'Certificates', 'Contact']
  .map(label => ({ label, id: label.toLowerCase() }))

export const navLinks = sections.slice(1)

export function useSectionNavigation() {
  const [activeSection, setActiveSection] = useState('hero')
  const [compact, setCompact] = useState(false)
  const { scrollY, scrollYProgress } = useScroll({ trackContentSize: true })

  useEffect(() => {
    const elements = sections.map(({ id }) => document.getElementById(id))
    let tops = []
    let previous = window.scrollY
    let previousTime = performance.now()
    let current = ''
    let tight = false

    function update(y) {
      const probe = y + Math.min(220, window.innerHeight * 0.32)
      const index = Math.max(0, tops.findLastIndex(top => top <= probe))
      const id = sections[index].id
      if (id !== current) {
        current = id
        setActiveSection(id)
      }

      const now = performance.now()
      const velocity = (y - previous) / Math.max(1, now - previousTime)
      previous = y
      previousTime = now
      const next = index > 0 && (tight ? velocity > -0.35 : velocity > 0.65)
      if (tight !== next) {
        tight = next
        setCompact(next)
      }
    }

    // Recalculate offsets only when layout changes, including category filters.
    const observer = new ResizeObserver(() => {
      tops = elements.map(el => el.getBoundingClientRect().top + window.scrollY)
      update(window.scrollY)
    })
    elements.forEach(el => observer.observe(el))
    const unsubscribe = scrollY.on('change', update)
    return () => {
      observer.disconnect()
      unsubscribe()
    }
  }, [scrollY])

  return { activeSection, compact, scrollYProgress }
}

export function ScrollProgress({ scrollYProgress }) {
  const reduced = useScrollReduced()
  const progress = useSpring(scrollYProgress, { stiffness: 280, damping: 34, restDelta: 0.0001 })

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left pointer-events-none bg-gradient-to-r from-[#38bdf8] via-[#6366f1] to-[#a855f7]"
      style={{ scaleX: reduced ? scrollYProgress : progress }}
    />
  )
}
