'use client'

import { ScrollHeading } from './ScrollEffects'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Send, Mail, Phone, MapPin, CheckCircle, Sparkles } from 'lucide-react'
import { GitHubIcon, LinkedInIcon, InstagramIcon } from './SocialIcons'
import Magnetic from './Magnetic'
import Card3D from './Card3D'
import { GlassEffect } from './ui/liquid-glass'

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'ferdinandarya80@gmail.com', href: 'mailto:ferdinandarya80@gmail.com' },
  { icon: Phone, label: 'Phone', value: '0857-7913-7093', href: 'tel:085779137093' },
  { icon: MapPin, label: 'Location', value: 'Dadap, Tangerang, Banten' },
]

const socialLinks = [
  { Icon: GitHubIcon, label: 'GitHub Profile', href: 'https://github.com/TricQs' },
  { Icon: LinkedInIcon, label: 'LinkedIn Profile', href: 'https://www.linkedin.com/in/ferdinandaryaw/' },
  { Icon: InstagramIcon, label: 'Instagram Profile', href: 'https://www.instagram.com/ferndaryzt/' },
]

export default function ContactSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setError(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await response.json()

      if (response.ok) {
        setSent(true)
        setForm({ name: '', email: '', message: '' })
        setTimeout(() => setSent(false), 5000)
      } else {
        setError(data.error || 'Failed to send message. Please try again.')
      }
    } catch (err) {
      console.error('Contact submission error:', err)
      setError('Connection error. Please check your internet connection and try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="section-padding relative"
    >
      <div className="absolute top-0 left-0 right-0 section-divider" />

      {/* Stage Finale Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full opacity-15 blur-3xl"
          style={{ background: 'radial-gradient(ellipse at bottom, rgba(59,130,246,0.3) 0%, transparent 70%)' }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[#cbd5e1] mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
            06 — Finale &amp; Contact Stage
          </span>
          <ScrollHeading
            className="text-4xl sm:text-5xl md:text-[3.5rem] font-bold mt-2 leading-[1.08] tracking-[-0.035em] text-gradient"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            Let&apos;s Build Something Iconic
          </ScrollHeading>
          <p className="text-sm text-[#cbd5e1] mt-4 max-w-lg mx-auto leading-relaxed">
            Open to entry-level engineering roles, internships, web application development, or technical collaboration.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Interactive Form Stage */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.7 }}
          >
            <Card3D maxRotate={6} className="h-full">
              <GlassEffect className="rounded-2xl border border-white/15 h-full">
                <form onSubmit={handleSubmit} className="space-y-5 p-8 w-full backdrop-blur-xl shadow-2xl" aria-label="Contact form">
                <div>
                  <label htmlFor="contact-name" className="block text-[11px] font-medium tracking-[0.12em] uppercase text-[#cbd5e1] mb-2">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-3.5 border border-white/10 rounded-xl text-sm text-[#f5f5f7] placeholder-[#cbd5e1]/60 focus:border-[#d4a853]/40 focus:bg-white/[0.05] focus:shadow-[0_0_24px_rgba(212,168,83,0.08)] focus:outline-none transition-[border-color,background,box-shadow] duration-300 bg-white/[0.015]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-[11px] font-medium tracking-[0.12em] uppercase text-[#cbd5e1] mb-2">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="jane@company.com"
                    className="w-full px-4 py-3.5 border border-white/10 rounded-xl text-sm text-[#f5f5f7] placeholder-[#cbd5e1]/60 focus:border-[#d4a853]/40 focus:bg-white/[0.05] focus:shadow-[0_0_24px_rgba(212,168,83,0.08)] focus:outline-none transition-[border-color,background,box-shadow] duration-300 bg-white/[0.015]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[11px] font-medium tracking-[0.12em] uppercase text-[#cbd5e1] mb-2">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Hello Ferdinand, I'd like to discuss..."
                    className="w-full px-4 py-3.5 border border-white/10 rounded-xl text-sm text-[#f5f5f7] placeholder-[#cbd5e1]/60 focus:border-[#d4a853]/40 focus:bg-white/[0.05] focus:shadow-[0_0_24px_rgba(212,168,83,0.08)] focus:outline-none transition-[border-color,background,box-shadow] duration-300 resize-none bg-white/[0.015]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending || sent}
                  className={`w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-sm font-bold transition-[background,border-color,color,box-shadow] duration-300 cursor-pointer ${
                    sent
                      ? 'bg-[#d4a853]/10 border border-[#d4a853]/30 text-[#d4a853]'
                      : 'text-[#08080c] shadow-[0_0_30px_rgba(212,168,83,0.2)]'
                  }`}
                  style={!sent ? {
                    background: 'linear-gradient(135deg, #e8c67a 0%, #d4a853 50%, #c49a48 100%)',
                  } : undefined}
                >
                  {sent ? (
                    <>
                      <CheckCircle size={16} /> Message Sent Successfully!
                    </>
                  ) : sending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-[#060606]/30 border-t-[#060606] rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={15} /> Send Message
                    </>
                  )}
                </button>

                <div aria-live="polite" className="text-center">
                  {error && <p className="text-xs text-rose-400 mt-2">{error}</p>}
                </div>
              </form>
            </GlassEffect>
          </Card3D>
          </motion.div>

          {/* Contact Details & Availability Stage */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              {contactInfo.map((item) => (
                <Card3D key={item.label} maxRotate={8}>
                  <div className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.015] hover:border-white/20 transition-[border-color,background] duration-300">
                    <div className="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center flex-shrink-0 bg-white/[0.03]">
                      <item.icon size={18} className="text-[#f5f5f7]" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#cbd5e1] mb-0.5">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-sm text-[#f5f5f7] hover:text-white transition-colors font-medium">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm text-[#f5f5f7] font-medium">{item.value}</p>
                      )}
                    </div>
                  </div>
                </Card3D>
              ))}
            </div>

            <div className="section-divider" />

            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#cbd5e1] mb-4 font-semibold">
                Social Profiles
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <Magnetic key={social.label} strength={0.3}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="w-11 h-11 border border-white/10 rounded-xl flex items-center justify-center hover:border-white/30 hover:bg-white/[0.06] transition-[border-color,color,background] duration-300 text-[#cbd5e1] hover:text-[#f5f5f7] bg-white/[0.02]"
                    >
                      <social.Icon size={16} />
                    </a>
                  </Magnetic>
                ))}
              </div>
            </div>

            <div className="border border-[#d4a853]/20 rounded-2xl p-6 bg-[#d4a853]/5 backdrop-blur-md relative overflow-hidden">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#d4a853] animate-ping" />
                <span className="text-[11px] font-bold text-[#d4a853] tracking-wider uppercase">Open for Work</span>
              </div>
              <p className="text-xs text-[#cbd5e1] leading-relaxed">
                Actively seeking entry-level software engineering positions, front-end developer roles, internships, and technical projects.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
