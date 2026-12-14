'use client'

import {
  Terminal,
  Database,
  ShieldCheck,
  Box,
  PlayCircle,
  Smartphone,
  Flame,
  Sparkles,
  Activity,
} from 'lucide-react'

/**
 * Bespoke 16:10 visual cover banners for exhibits without live website screenshots
 * (backend services, mobile apps, AR demos, or offline custom domains) so every card
 * in the grid maintains uniform visual rhythm without empty vertical space.
 */
export default function ProjectCoverArtwork({ theme, title, accentColor = '#38bdf8' }) {
  if (theme === 'horror-studio') {
    return (
      <div className="relative w-full h-full bg-[#09060b] overflow-hidden flex flex-col justify-between p-4 select-none">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 75% 25%, rgba(244,63,94,0.34), transparent 55%), radial-gradient(circle at 20% 85%, rgba(136,19,55,0.35), transparent 55%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 4px)',
          }}
        />
        <div className="relative z-10 flex items-center justify-between">
          <span className="text-[9px] font-mono uppercase tracking-[0.22em] text-rose-300/90 px-2 py-0.5 rounded border border-rose-500/30 bg-rose-500/10">
            INDIE HORROR STUDIO
          </span>
          <Flame size={14} className="text-rose-400/80" />
        </div>
        <div className="relative z-10 my-auto py-2">
          <div
            className="text-2xl sm:text-3xl font-extrabold tracking-[0.18em] text-white/95 drop-shadow-[0_0_24px_rgba(244,63,94,0.45)]"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            THEDEMIT
          </div>
          <p className="text-[10px] font-mono text-rose-200/75 tracking-wider mt-1">
            LORE ARCHIVE • MEDIA UPDATES • SEO REPORT
          </p>
        </div>
        <div className="relative z-10 flex items-center gap-2 text-[9px] font-mono text-white/60">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
          <span>REACT · FRAMER MOTION · CUSTOM DOMAIN</span>
        </div>
      </div>
    )
  }

  if (theme === 'backend-ssr') {
    return (
      <div className="relative w-full h-full bg-[#090812] overflow-hidden flex flex-col justify-between p-4 select-none">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 80% 20%, rgba(139,92,246,0.34), transparent 55%), radial-gradient(circle at 15% 85%, rgba(16,185,129,0.2), transparent 55%)',
          }}
        />
        {/* Mini Terminal Header */}
        <div className="relative z-10 flex items-center justify-between pb-2 border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <Terminal size={12} className="text-violet-400" />
            <span className="text-[9px] font-mono text-violet-200/90 tracking-wider">
              express-ssr-engine
            </span>
          </div>
          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 flex items-center gap-1">
            <Database size={9} /> Supabase PG
          </span>
        </div>

        {/* Route & Security Stack */}
        <div className="relative z-10 space-y-1.5 font-mono text-[10px] my-auto py-1">
          <div className="flex items-center justify-between px-2 py-1 rounded bg-white/[0.04] border border-white/10">
            <span className="text-emerald-300">POST /auth/login</span>
            <span className="text-[9px] text-violet-300">httpOnly JWT</span>
          </div>
          <div className="flex items-center justify-between px-2 py-1 rounded bg-white/[0.04] border border-white/10">
            <span className="text-sky-300">GET /posts/:slug</span>
            <span className="text-[9px] text-slate-300">SSR + XSS Safe</span>
          </div>
          <div className="flex items-center justify-between px-2 py-1 rounded bg-white/[0.04] border border-white/10">
            <span className="text-amber-300">CRUD /dashboard</span>
            <span className="text-[9px] text-emerald-300 inline-flex items-center gap-1">
              <ShieldCheck size={10} /> Author Guard
            </span>
          </div>
        </div>
      </div>
    )
  }

  if (theme === 'ar-3d') {
    return (
      <div className="relative w-full h-full bg-[#090814] overflow-hidden flex flex-col justify-between p-4 select-none">
        <div
          className="absolute inset-0 opacity-65"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(168,85,247,0.34), transparent 58%), radial-gradient(circle at 85% 85%, rgba(99,102,241,0.28), transparent 50%)',
          }}
        />
        {/* Subtle AR Spatial Grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(rgba(168,85,247,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.25) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />
        {/* AR Viewfinder Brackets */}
        <div className="relative z-10 flex items-center justify-between">
          <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-purple-200/90 px-2 py-0.5 rounded border border-purple-400/35 bg-purple-500/15">
            AR FOUNDATION • 3D
          </span>
          <span className="text-[9px] font-mono text-purple-200/80 inline-flex items-center gap-1">
            <PlayCircle size={12} className="text-purple-300" /> VIDEO DEMO
          </span>
        </div>

        <div className="relative z-10 mx-auto my-auto flex flex-col items-center justify-center">
          <div className="relative px-5 py-3 border border-purple-400/40 rounded-xl bg-black/35 backdrop-blur-sm flex items-center gap-3">
            <Box size={22} className="text-purple-300" />
            <div>
              <div className="text-xs font-bold text-white tracking-wide">3D Human Anatomy</div>
              <div className="text-[9px] font-mono text-purple-200/75">SURFACE TRACKING • UNITY C#</div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[9px] font-mono text-purple-200/65">
          <span>PLANE DETECTED</span>
          <span>INTERACTIVE 3D MODEL</span>
        </div>
      </div>
    )
  }

  if (theme === 'mobile-app') {
    return (
      <div className="relative w-full h-full bg-[#100a07] overflow-hidden flex flex-col justify-between p-4 select-none">
        <div
          className="absolute inset-0 opacity-65"
          style={{
            background:
              'radial-gradient(circle at 75% 30%, rgba(249,115,22,0.34), transparent 55%), radial-gradient(circle at 20% 80%, rgba(245,158,11,0.24), transparent 55%)',
          }}
        />
        <div className="relative z-10 flex items-center justify-between">
          <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-orange-200/90 px-2 py-0.5 rounded border border-orange-400/35 bg-orange-500/15">
            REACT NATIVE APP
          </span>
          <Smartphone size={14} className="text-orange-300/85" />
        </div>

        {/* Mini Mobile UI Mockup */}
        <div className="relative z-10 my-auto flex items-center gap-3">
          <div className="w-24 rounded-xl border border-white/15 bg-black/50 p-2.5 space-y-1.5 backdrop-blur-sm">
            <div className="flex items-center justify-between text-[8px] font-mono text-orange-300">
              <span>GYMBAR</span>
              <Activity size={10} />
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-orange-400 to-amber-300" />
            </div>
            <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
            <div className="grid grid-cols-2 gap-1 pt-1">
              <div className="h-5 rounded bg-orange-500/20 border border-orange-400/25" />
              <div className="h-5 rounded bg-white/[0.05] border border-white/10" />
            </div>
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold text-white leading-tight">GymBar Mobile</div>
            <p className="text-[10px] font-mono text-orange-200/75 mt-1 leading-snug">
              Workout Routines • Exercise Guides • Fitness Articles
            </p>
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-2 text-[9px] font-mono text-orange-200/65">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
          <span>MOBILE UI • PROJECT FILES</span>
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full h-full bg-[#0a0c14] overflow-hidden flex items-center justify-center p-5 select-none">
      <div
        className="absolute inset-0 opacity-45"
        style={{
          background: `radial-gradient(circle at 50% 40%, ${accentColor}44, transparent 65%)`,
        }}
      />
      <div className="relative z-10 flex flex-col items-center text-center gap-2">
        <Sparkles size={22} style={{ color: accentColor }} />
        <span className="text-xs font-semibold text-white/90 line-clamp-2">{title}</span>
      </div>
    </div>
  )
}
