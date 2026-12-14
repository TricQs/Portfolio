'use client'

import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { motion, MotionConfig, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const ReducedMotion = createContext(false)
export const useScrollReduced = () => useContext(ReducedMotion)

export function ScrollPreferences({ children }) {
  const initial = useReducedMotion()
  const [reduced, setReduced] = useState(initial)

  // Framer Motion 12 captures the initial preference. Also handle OS changes.
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  return (
    <ReducedMotion.Provider value={reduced}>
      <MotionConfig reducedMotion={reduced ? 'always' : 'never'}>{children}</MotionConfig>
    </ReducedMotion.Provider>
  )
}

export function ScrollHeading({ children, ...props }) {
  const target = useRef(null)
  const reduced = useScrollReduced()
  const { scrollYProgress } = useScroll({ target, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 0.4, 1], [18, 0, -8])

  return (
    <motion.h2 {...props} ref={target} style={{ ...props.style, y: reduced ? 0 : y }}>
      {children}
    </motion.h2>
  )
}

export function ProjectDepth({ children }) {
  const target = useRef(null)
  const reduced = useScrollReduced()
  // Equal-height grid cells share offsets, even when filtering changes the rows.
  const { scrollYProgress } = useScroll({ target, offset: ['start end', 'end start'] })
  const stops = [0, 0.22, 0.8, 1]
  const y = useTransform(scrollYProgress, stops, [24, 0, 0, -12])
  const scale = useTransform(scrollYProgress, stops, [0.97, 1, 1, 0.985])
  const opacity = useTransform(scrollYProgress, stops, [0.65, 1, 1, 0.8])

  return (
    <motion.div ref={target} className="h-full" style={reduced ? { y: 0, scale: 1, opacity: 1 } : { y, scale, opacity }}>
      {children}
    </motion.div>
  )
}
