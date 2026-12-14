'use client'

import { ScrollHeading, useScrollReduced } from './ScrollEffects'

import { useRef } from 'react'
import { motion, useInView, useScroll } from 'framer-motion'
import { ExternalLink, Calendar, Briefcase, Award, CheckCircle2 } from 'lucide-react'
import Card3D from './Card3D'
import Magnetic from './Magnetic'
import { GlassEffect } from './ui/liquid-glass'

const experiences = [
  {
    position: 'Front-End Developer Intern',
    company: 'ICA Course',
    period: 'Jan 2026 – Jun 2026',
    description:
      'Designed and developed a responsive landing page for an online tutoring course platform. Collaborated on UI layout prototypes, component styling with Tailwind CSS, and deployment on Vercel.',
    highlights: [
      'Engineered high-speed landing page with clean layout architecture using Next.js & Tailwind CSS.',
      'Optimized asset loading and mobile responsiveness achieving seamless cross-browser display.',
      'Deployed production build on Vercel with structured meta tags for search engine discoverability.',
    ],
    link: 'https://www.bimbel-icacourse.com/',
    linkLabel: 'bimbel-icacourse.com',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Vercel', 'UI/UX Design'],
    accentColor: '#3b82f6',
  }
]

export default function ExperienceSection() {
  const ref = useRef(null)
  const timeline = useRef(null)
  const reduced = useScrollReduced()
  const { scrollYProgress } = useScroll({ target: timeline, offset: ['start 70%', 'end 55%'] })
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="experience"
      ref={ref}
      className="section-padding relative"
    >
      <div className="absolute top-0 left-0 right-0 section-divider" />

      {/* Ambient Background Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute top-1/4 left-0 w-[500px] h-[400px] rounded-full opacity-[0.06] blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.25) 0%, transparent 70%)' }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[#cbd5e1] mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
            04 — Career &amp; Experience
          </span>
          <ScrollHeading
            className="text-4xl sm:text-5xl md:text-[3.25rem] font-bold mt-2 leading-[1.08] tracking-[-0.035em] text-gradient"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            Cinematic Experience Timeline
          </ScrollHeading>
        </motion.div>

        {/* Timeline Stage */}
        <div ref={timeline} className="relative">
          <div aria-hidden="true" className="absolute left-4 md:left-8 inset-y-0 w-0.5 bg-white/10">
            <motion.div
              className="h-full origin-top bg-gradient-to-b from-[#38bdf8] via-[#6366f1] to-[#a855f7]"
              style={{ scaleY: reduced ? 1 : scrollYProgress }}
            />
          </div>

          <div className="space-y-8 pl-12 md:pl-20">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.position}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="relative group"
              >
                {/* Glowing Node Dot — aligned with timeline line */}
                <div className="absolute -left-[2.625rem] md:-left-[3.625rem] top-7 flex items-center justify-center">
                  <span className="relative flex h-5 w-5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4a853] opacity-75" />
                    <span className="relative inline-flex rounded-full h-5 w-5 bg-[#d4a853] border-2 border-white/20 shadow-[0_0_15px_rgba(212,168,83,0.6)]" />
                  </span>
                </div>

                {/* 3D Timeline Stage Card */}
                <Card3D maxRotate={8} className="rounded-2xl">
                  <GlassEffect className="rounded-2xl border border-white/10 h-full">
                    <div className="p-7 md:p-8 bg-gradient-to-br from-white/[0.03] to-white/[0.005] backdrop-blur-md transition-[border-color,background] duration-300">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div>
                          <div className="flex items-center gap-3 flex-wrap">
                            <h3
                              className="text-xl font-bold text-[#f5f5f7] tracking-tight"
                              style={{ fontFamily: 'var(--font-space-grotesk)' }}
                            >
                              {exp.position}
                            </h3>
                            <span className="px-3 py-1 rounded-full text-[11px] font-mono text-[#d4a853] border border-[#d4a853]/20 bg-[#d4a853]/10">
                              {exp.company}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-[#cbd5e1] text-xs font-mono bg-white/[0.02] border border-white/10 px-3 py-1.5 rounded-full">
                          <Calendar size={13} strokeWidth={1.75} />
                          {exp.period}
                        </div>
                      </div>

                      <p className="text-sm text-[#cbd5e1] leading-relaxed mb-6">
                        {exp.description}
                      </p>

                      {/* Key Highlights */}
                      <div className="space-y-2.5 mb-6">
                        {exp.highlights.map((h, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs text-[#cbd5e1] leading-relaxed">
                            <CheckCircle2 size={15} className="text-[#d4a853] flex-shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Badges */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {exp.tags.map(tag => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 text-[10px] rounded-lg border border-white/10 text-[#cbd5e1] bg-white/[0.02]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Action Link */}
                      {exp.link && (
                        <Magnetic strength={0.2}>
                          <a
                            href={exp.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-xs text-[#f5f5f7] hover:text-white font-semibold transition-colors bg-white/[0.04] hover:bg-white/[0.1] px-4 py-2 rounded-xl border border-white/10"
                          >
                            <ExternalLink size={13} />
                            {exp.linkLabel}
                          </a>
                        </Magnetic>
                      )}
                    </div>
                  </GlassEffect>
                </Card3D>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
