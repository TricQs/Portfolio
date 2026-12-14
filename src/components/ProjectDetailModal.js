'use client'

import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import {
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GitBranch,
  FileText,
  PlayCircle,
  Maximize2,
  Minimize2,
  Check,
  Globe,
  Images,
  Sparkles,
} from 'lucide-react'
import { useScrollReduced } from './ScrollEffects'

function GalleryImage({ src, alt, eager = false, className = '' }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const hasError = !src || failedSrc === src

  if (hasError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#94a3b8] bg-[#0b0d14]">
        <Images size={28} className="opacity-40" />
        <span className="text-xs font-mono">Preview unavailable</span>
      </div>
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 1024px) 100vw, 960px"
      loading={eager ? 'eager' : 'lazy'}
      className={className}
      onError={() => setFailedSrc(src)}
    />
  )
}

function ProjectDetailModalContent({ project, onClose }) {
  const reduced = useScrollReduced()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const gallery = project.gallery ?? []
  const hasGallery = gallery.length > 0
  const safeIndex = hasGallery ? Math.min(activeIndex, gallery.length - 1) : 0
  const activeSlide = hasGallery ? gallery[safeIndex] : null

  // Lock page scroll while modal is open
  useEffect(() => {
    const prevBodyOverflow = document.body.style.overflow
    const prevHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = prevBodyOverflow
      document.documentElement.style.overflow = prevHtmlOverflow
    }
  }, [])

  const handlePrev = useCallback(() => {
    if (!hasGallery) return
    setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length)
  }, [gallery.length, hasGallery])

  const handleNext = useCallback(() => {
    if (!hasGallery) return
    setActiveIndex((prev) => (prev + 1) % gallery.length)
  }, [gallery.length, hasGallery])

  // Keyboard shortcuts: Escape, Left/Right arrows
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        if (isFullscreen) {
          setIsFullscreen(false)
        } else {
          onClose()
        }
      } else if (e.key === 'ArrowLeft' && gallery.length > 1) {
        e.preventDefault()
        handlePrev()
      } else if (e.key === 'ArrowRight' && gallery.length > 1) {
        e.preventDefault()
        handleNext()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isFullscreen, gallery.length, handlePrev, handleNext, onClose])

  const displayHost = project.live
    ? project.live.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : project.github
      ? project.github.replace(/^https?:\/\//, '')
      : 'local-project'

  return (
    <motion.div
      key="project-detail-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0.1 : 0.22 }}
      onClick={() => (isFullscreen ? setIsFullscreen(false) : onClose())}
      className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-2xl p-3 sm:p-5 md:p-8 flex items-center justify-center overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
    >
          {isFullscreen && activeSlide ? (
            /* Fullscreen Lightbox View for High-Res Website Screenshot Inspection */
            <motion.div
              key="fullscreen-lightbox"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: reduced ? 0.1 : 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-7xl h-[88vh] rounded-2xl overflow-hidden border border-white/20 bg-[#08090e] shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 bg-black/60 backdrop-blur-md">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-xs font-mono text-[#38bdf8]">
                    {String(safeIndex + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#f5f5f7] truncate">
                    {project.title} — {activeSlide.caption}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsFullscreen(false)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#cbd5e1] hover:text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 transition-colors cursor-pointer"
                    title="Exit Fullscreen (Esc)"
                  >
                    <Minimize2 size={14} />
                    <span className="hidden sm:inline">Exit Fullscreen</span>
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="p-2 rounded-full bg-white/10 text-white hover:bg-white/25 border border-white/20 transition-colors cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="relative flex-1 bg-[#05060a]">
                <GalleryImage
                  src={activeSlide.src}
                  alt={`${project.title} — ${activeSlide.caption}`}
                  eager
                  className="object-contain p-3 sm:p-6"
                />
                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous screenshot"
                      className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/75 hover:bg-[#38bdf8] text-white hover:text-[#08080c] border border-white/20 transition-all shadow-xl cursor-pointer"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next screenshot"
                      className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/75 hover:bg-[#38bdf8] text-white hover:text-[#08080c] border border-white/20 transition-all shadow-xl cursor-pointer"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          ) : (
            /* Main Project Detail & Interactive Website Gallery Modal */
            <motion.div
              key="detail-card"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: reduced ? 0.1 : 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[90vh] rounded-2xl overflow-hidden border border-white/15 bg-[#0a0b10]/95 shadow-[0_30px_100px_rgba(0,0,0,0.85)] flex flex-col"
            >
              {/* Top Ambient Accent Strip */}
              <div className={`h-1 w-full shrink-0 bg-gradient-to-r ${project.gradient}`} />

              {/* Modal Header */}
              <div className="flex items-start sm:items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-white/10 bg-white/[0.02] shrink-0">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[11px] font-mono text-[#94a3b8]">[{project.number}]</span>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full border border-white/15 text-[#e2e8f0] bg-white/[0.05] inline-flex items-center gap-1.5 font-medium">
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{
                          background: project.accentColor,
                          boxShadow: `0 0 8px ${project.accentColor}`,
                        }}
                      />
                      {project.statusText}
                    </span>
                    {project.platforms?.map((platform) => (
                      <span
                        key={platform}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-full border border-[#38bdf8]/30 bg-[#38bdf8]/10 text-[#7dd3fc]"
                      >
                        {platform}
                      </span>
                    ))}
                    {project.year && (
                      <span className="text-[10px] font-mono text-[#94a3b8]">{project.year}</span>
                    )}
                  </div>
                  <h3
                    id="project-detail-title"
                    className="text-lg sm:text-2xl font-bold text-[#f5f5f7] leading-tight tracking-tight"
                    style={{ fontFamily: 'var(--font-space-grotesk)' }}
                  >
                    {project.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-full bg-white/[0.07] hover:bg-white/[0.18] text-[#e2e8f0] hover:text-white border border-white/15 transition-colors shrink-0 cursor-pointer"
                  aria-label="Close project details"
                  title="Close (Esc)"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable Modal Body */}
              <div className="overflow-y-auto flex-1 px-5 sm:px-7 py-5 sm:py-6 space-y-6">
                {/* Interactive Website Gallery Section */}
                {hasGallery ? (
                  <div className="space-y-3">
                    {/* Browser Chrome + Main Screenshot Stage */}
                    <div className="rounded-xl overflow-hidden border border-white/15 bg-[#06070b] shadow-2xl">
                      {/* Mini Browser Address Bar */}
                      <div className="flex items-center justify-between gap-3 px-3.5 py-2 border-b border-white/10 bg-white/[0.03]">
                        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                        </div>

                        <div className="flex-1 max-w-md mx-auto px-3 py-1 rounded-md bg-black/40 border border-white/10 text-[10px] sm:text-[11px] font-mono text-[#94a3b8] truncate text-center flex items-center justify-center gap-1.5">
                          <Globe size={11} className="text-[#38bdf8] shrink-0" />
                          <span className="truncate">{displayHost}</span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[10px] font-mono text-[#94a3b8]">
                            {String(safeIndex + 1).padStart(2, '0')}/{String(gallery.length).padStart(2, '0')}
                          </span>
                          <button
                            type="button"
                            onClick={() => setIsFullscreen(true)}
                            className="p-1.5 rounded-md text-[#cbd5e1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                            title="View Fullscreen"
                            aria-label="View screenshot fullscreen"
                          >
                            <Maximize2 size={13} />
                          </button>
                        </div>
                      </div>

                      {/* Active Slide Container */}
                      <div className="relative aspect-[16/10] w-full bg-[#05060a] overflow-hidden group/stage">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeSlide.src}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: reduced ? 0.08 : 0.22 }}
                            className="relative w-full h-full cursor-zoom-in"
                            onClick={() => setIsFullscreen(true)}
                          >
                            <GalleryImage
                              src={activeSlide.src}
                              alt={`${project.title} — ${activeSlide.caption}`}
                              eager
                              className="object-cover object-top"
                            />
                          </motion.div>
                        </AnimatePresence>

                        {/* Prev / Next Navigation Arrows */}
                        {gallery.length > 1 && (
                          <>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                handlePrev()
                              }}
                              aria-label="Previous screenshot"
                              className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-[#38bdf8] text-white hover:text-[#08080c] border border-white/20 backdrop-blur-md transition-all shadow-lg cursor-pointer"
                            >
                              <ChevronLeft size={18} />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleNext()
                              }}
                              aria-label="Next screenshot"
                              className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-[#38bdf8] text-white hover:text-[#08080c] border border-white/20 backdrop-blur-md transition-all shadow-lg cursor-pointer"
                            >
                              <ChevronRight size={18} />
                            </button>
                          </>
                        )}

                        {/* Slide Caption Bar */}
                        <div className="absolute inset-x-0 bottom-0 px-4 py-2.5 bg-gradient-to-t from-black/90 via-black/65 to-transparent flex items-center justify-between gap-3 pointer-events-none">
                          <div className="flex items-center gap-2 min-w-0">
                            {activeSlide.tag && (
                              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#38bdf8]/20 border border-[#38bdf8]/40 text-[#7dd3fc] shrink-0">
                                {activeSlide.tag}
                              </span>
                            )}
                            <span className="text-xs text-[#f5f5f7] font-medium truncate">
                              {activeSlide.caption}
                            </span>
                          </div>
                          <span className="hidden sm:inline text-[10px] font-mono text-[#94a3b8] shrink-0">
                            Click image to expand
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Thumbnail Strip */}
                    {gallery.length > 1 && (
                      <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                        {gallery.map((item, idx) => {
                          const isActive = idx === safeIndex
                          return (
                            <button
                              key={item.src}
                              type="button"
                              onClick={() => setActiveIndex(idx)}
                              className={`relative shrink-0 w-28 sm:w-36 aspect-[16/10] rounded-lg overflow-hidden border transition-all cursor-pointer group/thumb ${
                                isActive
                                  ? 'border-[#38bdf8] ring-2 ring-[#38bdf8]/40 opacity-100 scale-[1.02]'
                                  : 'border-white/15 opacity-60 hover:opacity-95 hover:border-white/35'
                              }`}
                            >
                              <GalleryImage
                                src={item.src}
                                alt={item.caption}
                                className="object-cover object-top"
                              />
                              <div className="absolute inset-x-0 bottom-0 px-2 py-1 bg-black/75 text-[9px] font-mono text-[#e2e8f0] truncate text-left">
                                {item.tag || `View ${idx + 1}`}
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  /* Atmospheric Visual Banner for Non-Web / Backend / Mobile Exhibits */
                  <div className="relative rounded-xl overflow-hidden border border-white/10 p-6 sm:p-8 bg-white/[0.02]">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-50 pointer-events-none`}
                    />
                    <div className="relative z-10 flex items-center justify-between gap-4">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#94a3b8]">
                          {project.category}
                        </span>
                        <p className="text-sm text-[#e2e8f0] mt-1 max-w-xl">
                          {project.statusText === 'Video Demo'
                            ? 'Interactive AR mobile experience — watch the walkthrough video via the button below.'
                            : project.statusText === 'Project Files'
                              ? 'Mobile companion project archive — inspect project deliverables and documentation via the link below.'
                              : 'Server-side architecture & backend repository — inspect full implementation and database schema on GitHub.'}
                        </p>
                      </div>
                      <Sparkles size={28} style={{ color: project.accentColor }} className="shrink-0 opacity-80" />
                    </div>
                  </div>
                )}

                {/* Details Grid: Overview + Highlights + Tech Stack */}
                <div className="grid md:grid-cols-12 gap-6">
                  <div className="md:col-span-7 space-y-4">
                    <div>
                      <h4 className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#94a3b8] mb-2">
                        Project Overview
                      </h4>
                      <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed">
                        {project.longDescription || project.description}
                      </p>
                    </div>

                    {project.highlights?.length > 0 && (
                      <div>
                        <h4 className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#94a3b8] mb-2.5">
                          Key Engineering Highlights
                        </h4>
                        <ul className="space-y-2">
                          {project.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#e2e8f0] leading-relaxed">
                              <Check size={14} className="text-[#38bdf8] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="md:col-span-5 space-y-4">
                    <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02] space-y-3">
                      <h4 className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#94a3b8]">
                        Tech Stack &amp; Architecture
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-lg text-[11px] font-medium border border-white/10 text-[#e2e8f0] bg-white/[0.04]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {project.deployments?.length > 0 && (
                      <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02] space-y-2.5">
                        <h4 className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#94a3b8]">
                          Live Deployments
                        </h4>
                        <div className="space-y-2">
                          {project.deployments.map((dep) => (
                            <a
                              key={dep.url}
                              href={dep.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:border-[#38bdf8]/40 transition-all text-xs group/dep"
                            >
                              <div className="min-w-0">
                                <span className="font-semibold text-[#f5f5f7] block">{dep.provider}</span>
                                <span className="text-[10px] font-mono text-[#94a3b8] truncate block">
                                  {dep.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                                </span>
                              </div>
                              <ExternalLink size={13} className="text-[#38bdf8] shrink-0 group-hover/dep:translate-x-0.5 transition-transform" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Sticky Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-t border-white/10 bg-black/40 backdrop-blur-md shrink-0">
                <div className="flex flex-wrap items-center gap-3">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#08080c] bg-[#38bdf8] hover:bg-[#7dd3fc] px-4 py-2.5 rounded-xl transition-colors shadow-md"
                    >
                      {project.statusText === 'Video Demo' ? (
                        <>
                          <PlayCircle size={14} /> Watch Demo
                        </>
                      ) : (
                        <>
                          <ExternalLink size={14} /> Open Live Site
                        </>
                      )}
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f5f5f7] hover:text-white border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] px-4 py-2.5 rounded-xl transition-colors"
                    >
                      <GitBranch size={14} /> GitHub Code
                    </a>
                  )}
                  {project.report && (
                    <a
                      href={project.report}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f5f5f7] hover:text-white border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] px-4 py-2.5 rounded-xl transition-colors"
                    >
                      <FileText size={14} /> View Report
                    </a>
                  )}
                </div>

                {hasGallery && gallery.length > 1 && (
                  <span className="hidden sm:inline text-[10px] font-mono text-[#64748b]">
                    ← → Switch slides • ESC Close
                  </span>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
  )
}

export default function ProjectDetailModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <ProjectDetailModalContent
          key={project.number}
          project={project}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  )
}
