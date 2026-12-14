'use client'

import { useRef, useState, useMemo } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import {
  ExternalLink,
  GitBranch,
  PlayCircle,
  Layers,
  FileText,
  Images,
  Eye,
} from 'lucide-react'
import { ScrollHeading, ProjectDepth } from './ScrollEffects'
import Card3D from './Card3D'
import Magnetic from './Magnetic'
import ProjectDetailModal from './ProjectDetailModal'
import ProjectCoverArtwork from './ProjectCoverArtwork'
import { GlassEffect } from './ui/liquid-glass'
import { GlowingEffect } from './ui/glowing-effect'

const projects = [
  {
    number: '01',
    title: 'Selat — Interactive Island WebGPU Lagoon',
    category: 'Interactive 3D WebGPU',
    filterCategory: '3D & Games',
    year: '2026',
    platforms: ['Cloudflare Pages'],
    description:
      'A real-time desktop 3D lagoon showcase built with Three.js WebGPU, TSL shaders, and synthesized Web Audio. Features a 48-minute day/night cycle, 7 dynamic weather presets with terrain-occluded god rays, distance-delayed thunder, underwater caustics, and 80×80m boat wake physics.',
    longDescription:
      'Selat · Island WebGPU is an interactive coastal exploration demo powered by Three.js WebGPU and Three Shading Language (TSL). Players steer a four-point buoyant boat across a custom 513×513 terrain cove, dive beneath the surface with lens droplets and underwater caustics, and experience gradual weather transitions from morning mist to lightning storms with speed-of-sound thunder delay.',
    highlights: [
      'Custom TSL water shader with real-time 80×80m boat wake simulation, reflections, and underwater caustics.',
      '48-minute day/night cycle with glowing dock lights, fireflies, wildlife habitat, and terrain-occluded volumetric sunbeams.',
      'Dynamic Auto/Manual weather engine (Clear, Breeze, Mist, Overcast, Drizzle, Rain, Storm) with synthesized Web Audio.',
      'Adaptive render scaling targeting 60 FPS using local GLB assets and modular terrain/physics architecture.',
    ],
    tech: ['Three.js WebGPU', 'TSL Shaders', 'JavaScript', 'Vite', 'Web Audio API', 'GLB 3D', 'Cloudflare Pages'],
    live: 'https://cozylake.pages.dev/',
    deployments: [
      { provider: 'Cloudflare Pages', url: 'https://cozylake.pages.dev/' },
    ],
    github: null,
    statusText: 'Live Production',
    gradient: 'from-teal-500/35 via-amber-500/15 to-transparent',
    accentColor: '#14b8a6',
    gallery: [
      {
        src: '/projects/selat-webgpu/01-lagoon.jpg',
        tag: 'Golden Hour',
        caption: 'Interactive WebGPU lagoon cove, glowing dock cabin & buoyant boat',
      },
      {
        src: '/projects/selat-webgpu/02-sunlight.jpg',
        tag: 'Volumetric Light',
        caption: 'Terrain-occluded god rays and warm atmospheric scattering over the bay',
      },
      {
        src: '/projects/selat-webgpu/03-rain.jpg',
        tag: 'Rain Weather',
        caption: 'Wind-driven rain particles, overcast reflections & surface ripples',
      },
      {
        src: '/projects/selat-webgpu/04-storm.jpg',
        tag: 'Storm & Thunder',
        caption: 'Dynamic storm swells, distant lightning flashes & delayed thunder acoustics',
      },
      {
        src: '/projects/selat-webgpu/05-night.jpg',
        tag: 'Night Cycle',
        caption: 'Post-dusk cabin glow, fireflies, and nocturnal ambient soundscape',
      },
      {
        src: '/projects/selat-webgpu/06-wake.jpg',
        tag: 'Wake Physics',
        caption: 'Real-time 80×80m boat wake wave propagation & foam trail shader',
      },
    ],
  },
  {
    number: '02',
    title: 'Sunray Lover — Volumetric WebGPU Showcase',
    category: 'Interactive 3D WebGPU',
    filterCategory: '3D & Games',
    year: '2026',
    platforms: ['Cloudflare Pages'],
    description:
      'A real-time WebGPU + Three.js TSL volumetric Sun Ray / God Ray showcase featuring 4 explorable environments (Mountain, Village, City, and a connected 4-story walkable House), full 24-hour time-of-day cycle, 3 volumetric scattering modes, and Vista/Cinematic/Walk camera controls.',
    longDescription:
      'Sunray Lover demonstrates real-time shadow-volume raymarched god rays (GodraysNode) and physically weighted Mie forward-scattering in Three.js WebGPU & TSL. Visitors explore an alpine valley, countryside village, golden-hour metropolis, and a multi-story indoor house with precision volumetric shafts streaming through Venetian blinds, skylights, and rose windows.',
    highlights: [
      '4 distinct 3D environments: Mountain (640 tiered pines & glacial river), Village (22 cottages & windmill), City (70+ skyscrapers), and a connected 4-story walkable House.',
      '3 volumetric scattering modes: World-Wide shadow-volume raymarching, Wide 360° shafts, and POV Mie forward-scattering.',
      'Full 24-hour time-of-day cycle with dusk/night glowing windows, indoor shadow-map godrays, and hide-UI scenic mode.',
      '3 camera modes: curated Vistas (1–5), automated Cinematic dolly flythrough, and first-person Walk (WASD + mobile touch joystick).',
    ],
    tech: ['Three.js WebGPU', 'TSL Shaders', 'Volumetric God Rays', 'JavaScript', 'Vite', 'Cloudflare Pages'],
    live: 'https://sunray-lover.pages.dev/',
    deployments: [
      { provider: 'Cloudflare Pages', url: 'https://sunray-lover.pages.dev/' },
    ],
    github: 'https://github.com/TricQs/sunray-lover',
    statusText: 'Live Production',
    gradient: 'from-amber-400/35 via-orange-500/15 to-transparent',
    accentColor: '#f59e0b',
    gallery: [
      {
        src: '/projects/sunray-lover/01-sunset-mountain.png',
        tag: 'Sunset • Mountain',
        caption: 'Golden-hour volumetric sun rays slicing across misty alpine valley & pines',
      },
      {
        src: '/projects/sunray-lover/02-sunset-attic.png',
        tag: 'Sunset • Indoor',
        caption: 'Warm sunset god rays streaming diagonally through skylights & attic rafters',
      },
      {
        src: '/projects/sunray-lover/03-night-village.png',
        tag: 'Night • Village',
        caption: 'Silvery moonlit volumetric beams cutting above glowing hillside cottages',
      },
      {
        src: '/projects/sunray-lover/04-night-city.png',
        tag: 'Night • City',
        caption: 'Nocturnal volumetric shafts sweeping across central park & lit skyscrapers',
      },
    ],
  },
  {
    number: '03',
    title: 'Plexa — Integrated Academic LMS Platform',
    category: 'B2B SaaS & EdTech Platform',
    filterCategory: 'Web & Mobile',
    year: '2026',
    platforms: ['Cloudflare Pages', 'Vercel'],
    description:
      'A modern B2B SaaS Learning Management System and academic workspace built to replace legacy university portals. Features an interactive workspace demo with persistent chat notifications, 2 GB assignment uploads, auto-archived lecture recordings, non-QR attendance, and a B2B capacity pricing simulator.',
    longDescription:
      'Plexa ("One Network for Every Academic Need") unifies university and school academic workflows into a single responsive platform. Designed with an interactive hero demo workspace, problem-solution benchmarking against conventional portals, 6 core LMS modules, and an institutional capacity slider spanning 1,000 to 100,000+ active users.',
    highlights: [
      'Interactive Hero Demo Workspace showcasing persistent unread chat notifications, 2 GB cloud uploads, and auto-archived recordings.',
      'Structured 6-module LMS architecture covering non-QR attendance, automated thesis supervision scheduling, and SIAKAD/SSO readiness.',
      'Real-time B2B licensing calculator with interactive campus scale slider and monthly/annual billing comparison.',
      'Dual-deployed across Cloudflare Pages and Vercel with clean React + TypeScript + Vite build optimization.',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'B2B SaaS UI', 'Cloudflare Pages', 'Vercel'],
    live: 'https://plexa.pages.dev/',
    deployments: [
      { provider: 'Cloudflare Pages', url: 'https://plexa.pages.dev/' },
      { provider: 'Vercel', url: 'https://tunascendekia-five.vercel.app/' },
    ],
    github: 'https://github.com/TricQs/tunascendekia',
    statusText: 'Live Production',
    gradient: 'from-emerald-500/35 via-cyan-500/15 to-transparent',
    accentColor: '#10b981',
    gallery: [
      {
        src: '/projects/plexa/01-hero-demo.png',
        tag: 'Hero & Demo',
        caption: 'Interactive LMS demo workspace featuring persistent unread chat notifications',
      },
      {
        src: '/projects/plexa/02-modules.png',
        tag: '6 LMS Modules',
        caption: 'Core academic portal architecture replacing fragmented campus systems',
      },
      {
        src: '/projects/plexa/03-pricing-sim.png',
        tag: 'Pricing Simulator',
        caption: 'Interactive institutional capacity slider & B2B subscription estimator',
      },
    ],
  },
  {
    number: '04',
    title: 'PT Alfero Tunas Nazogi — Architectural Construction',
    category: 'Client Corporate Website',
    filterCategory: 'Web & Mobile',
    year: '2026',
    platforms: ['Vercel', 'Cloudflare Pages'],
    description:
      'An editorial architectural company profile website for a specialist indoor padel arena, commercial, and executive residence contractor. Features a filterable 7-project portfolio, measured structural engineering standards, 4-stage QA workflow, legal credentials, and direct WhatsApp RFQ.',
    longDescription:
      'Designed and built for PT Alfero Tunas Nazogi with a warm editorial architectural aesthetic (Instrument Serif & Plus Jakarta Sans). Highlights turnkey engineering credibility through concrete technical metrics (26m steel canopy span, 12mm panoramic tempered glass, 750 lux anti-glare arena lighting) alongside structured project case studies and official NIB/AHU legal verification.',
    highlights: [
      'Editorial typography and structured architectural ledger showcasing measurable construction specs upfront.',
      'Filterable 7-project construction archive covering indoor padel arenas, educational campuses, and public infrastructure.',
      'Dedicated 4-stage QA/QC delivery workflow, technical standard cards, leadership profile, and legal documentation section.',
      'Static-exported Next.js 15 & Tailwind CSS v4 architecture deployed seamlessly on both Vercel and Cloudflare Pages.',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel', 'Cloudflare Pages'],
    live: 'https://alfero-tunas-nazogi.vercel.app/',
    deployments: [
      { provider: 'Vercel', url: 'https://alfero-tunas-nazogi.vercel.app/' },
      { provider: 'Cloudflare Pages', url: 'https://alfero-tunas-nazogi.pages.dev/' },
    ],
    github: 'https://github.com/TricQs/alfero-tunas-nazogi',
    statusText: 'Live Production',
    gradient: 'from-amber-500/35 via-stone-400/15 to-transparent',
    accentColor: '#d97706',
    gallery: [
      {
        src: '/projects/alfero/01-hero.png',
        tag: 'Editorial Hero',
        caption: 'Architectural hero banner with structural engineering ledger metrics',
      },
      {
        src: '/projects/alfero/02-projects.png',
        tag: 'Project Archive',
        caption: 'Filterable showcase of turnkey padel arenas, schools & public renovations',
      },
      {
        src: '/projects/alfero/03-standards.png',
        tag: 'Technical Specs',
        caption: 'Measured structural tolerances: 26m steel span, 12mm glass & 750 lux lighting',
      },
    ],
  },
  {
    number: '05',
    title: 'DISC ARCHIVE — 3D Website Anime Rating & OST Showcase',
    category: 'Interactive 3D Web App',
    filterCategory: '3D & Games',
    year: '2026',
    platforms: ['Vercel', 'Cloudflare Pages'],
    description:
      'An interactive 3D anime rating and soundtrack archive featuring a React Three Fiber turntable platter, accordion spine-to-cover sleeve kinematics, GSAP vinyl flip-bounce transitions, seekable OST previews via Web Audio API, and a draggable 2006–2026 timeline scrubber.',
    longDescription:
      'DISC ARCHIVE combines Swiss editorial design with real-time WebGL turntable kinematics. Visitors browse 26 chronologically sorted anime releases via wheel, drag, keyboard, or timeline ruler, dive through the spinning vinyl into detailed rating dossiers, and scrub live official OST audio previews with interactive waveforms.',
    highlights: [
      'Zero-clipping React Three Fiber accordion spine-to-cover 3D shelf with procedural textures and spinning vinyl realism.',
      'GSAP-choreographed dive transitions, directional vinyl flip-bounce navigation, and smooth touch swipe inertia.',
      'Integrated Web Audio API playback engine with seekable waveform scrubbing, radio crossfade, and AnimeThemes OP video overlay.',
      'Next.js App Router API routes for CORS-safe artwork proxying and creditless opening video resolution.',
    ],
    tech: ['Next.js', 'TypeScript', 'Three.js', 'React Three Fiber', 'GSAP', 'Web Audio API', 'Vercel'],
    live: 'https://1epslagi-vert.vercel.app/',
    deployments: [
      { provider: 'Vercel', url: 'https://1epslagi-vert.vercel.app/' },
      { provider: 'Cloudflare Pages', url: 'https://1epslagi.pages.dev/' },
    ],
    github: 'https://github.com/TricQs/3D-Website',
    statusText: 'Live Demo',
    gradient: 'from-red-500/35 via-orange-500/15 to-transparent',
    accentColor: '#e05a3a',
    gallery: [
      {
        src: '/projects/disc-archive/01-turntable.png',
        tag: '3D Turntable',
        caption: 'Swiss editorial 3D turntable platter with spinning vinyl & chronological ruler',
      },
      {
        src: '/projects/disc-archive/02-detail-ost.png',
        tag: 'Dossier & OST',
        caption: 'Release detail dossier with multi-axis rating audit & seekable OST tracks',
      },
      {
        src: '/projects/disc-archive/03-showcase.png',
        tag: '3D Shelf View',
        caption: 'Smooth accordion spine-to-cover shelf kinematics across 2006–2026 releases',
      },
    ],
  },
  {
    number: '06',
    title: 'Tidebound: Little Fishing Days',
    category: 'Interactive Web Game',
    filterCategory: '3D & Games',
    year: '2026',
    platforms: ['Vercel'],
    description:
      'A cozy pixel-art browser fishing game built with HTML5 Canvas and procedural Web Audio soundscapes. Features volumetric god rays, optical sun lens flare, dynamic day/night & 5 weather cycles, physics-based casting and reeling tension, 4 depth zones, rare fish mutations, and a Hide UI scenic mode.',
    longDescription:
      'Tidebound: Little Fishing Days runs a custom 320×180 crisp pixel-art renderer at 60 FPS paired with an entirely synthesized Web Audio engine (Paul Kellet pink-noise lake lapping, rain, wildlife, and angling acoustics). Players row across four depth zones, battle fish with distinct AI fight styles, collect rare mutations, upgrade boats/rods at Willow Dock, and curate a live aquarium.',
    highlights: [
      'Custom 60 FPS HTML5 Canvas renderer featuring volumetric god rays, optical lens flare, rain fog, frogs & swans.',
      '5 dynamic weather systems (Calm Lake, Shower, Mystic Fog, Thunder Squall, Biolume Tide) affecting catch odds.',
      'Full progression loop: 4 lake depth zones, 6 rare mutation tiers, Willow Dock gear shop, quests, journal, and aquarium.',
      'Synthesized procedural Web Audio ambience with automatic background-tab idle mode and responsive mobile/desktop controls.',
    ],
    tech: ['React', 'TypeScript', 'TanStack Start', 'HTML5 Canvas', 'Web Audio API', 'Tailwind CSS', 'Vite'],
    live: 'https://tidebound-fishing-days.vercel.app/',
    deployments: [
      { provider: 'Vercel', url: 'https://tidebound-fishing-days.vercel.app/' },
    ],
    github: 'https://github.com/TricQs/Tidebound-Fishing-Days',
    statusText: 'Live Demo',
    gradient: 'from-cyan-500/35 via-sky-500/15 to-transparent',
    accentColor: '#06b6d4',
    gallery: [
      {
        src: '/projects/tidebound/02-gameplay.png',
        tag: 'Active Lake',
        caption: 'Lakeside pixel-art gameplay with volumetric god rays & optical lens flare',
      },
      {
        src: '/projects/tidebound/01-title.png',
        tag: 'Title Scene',
        caption: 'Cozy opening lakeside view with real-time mountain water reflections',
      },
      {
        src: '/projects/tidebound/03-shop.png',
        tag: 'Dock Outfitter',
        caption: 'Willow Dock upgrade shop for rods, lures, boats & depth-sonar gear',
      },
    ],
  },
  {
    number: '07',
    title: 'VM Tolak Angin — 3D Virtual Booth (Unity WebGL)',
    category: 'Unity WebGL 3D Experience',
    filterCategory: '3D & Games',
    year: '2026',
    platforms: ['Vercel'],
    description:
      'An interactive 3D Unity WebGL virtual merchandising kiosk walkthrough deployed directly in the browser. Showcases an illuminated circular Tolak Angin beverage booth with festive decorations, equipment props, menu displays, and real-time first-person WASD & mouse navigation.',
    longDescription:
      'Built in Unity and compiled to WebAssembly/WebGL for zero-install browser exploration on Vercel. Visitors navigate around a detailed illuminated Tolak Angin virtual merchandising kiosk complete with themed lighting, signage, beverage dispensers, espresso station, and POS counter.',
    highlights: [
      'Real-time 3D interactive virtual merchandising booth compiled from Unity to WebGL/WASM.',
      'First-person WASD walking and mouse-look camera controls for inspecting kiosk architecture up close.',
      'Detailed lighting, branded booth textures, festive hanging lanterns, and commercial equipment props.',
      'Hosted on Vercel for instant browser preview without requiring native desktop installation.',
    ],
    tech: ['Unity', 'WebGL', 'C#', '3D Environment', 'Vercel'],
    live: 'https://tolakangin.vercel.app/',
    deployments: [
      { provider: 'Vercel', url: 'https://tolakangin.vercel.app/' },
    ],
    github: 'https://github.com/TricQs/TolakAngin',
    statusText: 'Live Demo',
    gradient: 'from-yellow-500/35 via-red-500/15 to-transparent',
    accentColor: '#eab308',
    gallery: [
      {
        src: '/projects/tolak-angin/01-booth-overview.png',
        tag: '3D Kiosk Overview',
        caption: 'Illuminated circular Tolak Angin virtual merchandising booth in Unity WebGL',
      },
      {
        src: '/projects/tolak-angin/02-closeup-walkthrough.png',
        tag: 'Interactive Walkthrough',
        caption: 'Close-up first-person inspection of counter props, signage & festive lighting',
      },
    ],
  },
  {
    number: '08',
    title: 'Ica Course — Online Learning Landing Page',
    category: 'Internship Project',
    filterCategory: 'Internship',
    year: '2026',
    platforms: ['Custom Domain', 'Vercel', 'Cloudflare Pages'],
    description:
      'A modern landing page designed and built during a 6-month front-end internship at ICA Course. Features clean layout structure, responsive sidebar navigation, dark/light theme support, structured program cards, and fast page loading performance.',
    longDescription:
      'Developed during a practical front-end engineering internship at ICA Course, an Indonesian 1-on-1 private tutoring platform serving 1,000+ students from elementary to university levels. Built with Next.js and Tailwind CSS for high conversion clarity, responsive navigation, and fast Core Web Vitals.',
    highlights: [
      'Responsive hero showcase, structured academic program cards, and parent/student testimonial sections.',
      'Sidebar quick navigation with dark mode support and direct WhatsApp consultation routing.',
      'Production deployment on custom .com domain alongside Vercel and Cloudflare Pages builds.',
    ],
    tech: ['Next.js', 'Vercel', 'Cloudflare Pages', 'Tailwind CSS', 'UI/UX Design', '.com'],
    live: 'https://bimbel-icacourse.com/',
    deployments: [
      { provider: 'Production (.com)', url: 'https://bimbel-icacourse.com/' },
      { provider: 'Cloudflare Pages', url: 'https://icacourse.pages.dev/' },
      { provider: 'Vercel', url: 'https://icacourse.vercel.app/' },
    ],
    github: null,
    statusText: 'Live Production',
    gradient: 'from-blue-500/30 via-indigo-500/15 to-transparent',
    accentColor: '#3b82f6',
    gallery: [
      {
        src: '/projects/ica-course/01-hero.png',
        tag: 'Hero Section',
        caption: 'Clean landing page hero highlighting 1-on-1 private tutoring since 2021',
      },
      {
        src: '/projects/ica-course/02-programs.png',
        tag: 'Learning Programs',
        caption: 'Curated private tutoring packages from SD through university level',
      },
      {
        src: '/projects/ica-course/03-testimonials.png',
        tag: 'Testimonials',
        caption: 'Student and parent reviews paired with brand trust metrics',
      },
      {
        src: '/projects/ica-course/04-cta-footer.png',
        tag: 'CTA & Footer',
        caption: 'Conversion banner and structured contact/navigation footer',
      },
    ],
  },
  {
    number: '09',
    title: 'Personal Finance Management Web App (Uangku)',
    category: 'Full-Stack Web App',
    filterCategory: 'Full-Stack',
    year: '2026',
    platforms: ['Vercel'],
    description:
      'A full-stack personal finance web application featuring multi-account tracking, budget monitoring, multi-currency support, and financial health insights. Built with Next.js App Router, Supabase Auth (Google OAuth & Email Verification), PostgreSQL, and real-time multi-language support (ID, EN, JA).',
    longDescription:
      'UangKu is a full-stack personal finance platform engineered with Next.js App Router, Server Actions, and Supabase PostgreSQL. Supports wallets, bank accounts, automated burn-rate analytics, savings goals, debt tracking, recurring bill reminders, and localized interfaces across Indonesian, English, and Japanese.',
    highlights: [
      'Full-stack Next.js App Router with modular Server Actions and PostgreSQL triggers for balance integrity.',
      'Supabase Authentication supporting both email verification and Google OAuth sign-in flows.',
      'Real-time i18n localization (ID, EN, JA), multi-currency support, and financial health analytics.',
      'Smooth route-based Framer Motion page transitions and searchable command palette.',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'i18n', 'Google OAuth'],
    live: 'https://finance-project-uangku.vercel.app/',
    deployments: [
      { provider: 'Vercel', url: 'https://finance-project-uangku.vercel.app/' },
    ],
    github: 'https://github.com/TricQs/finance-project',
    statusText: 'Active Project',
    gradient: 'from-emerald-500/30 via-teal-500/15 to-transparent',
    accentColor: '#10b981',
    gallery: [
      {
        src: '/projects/uangku/02-dashboard-preview.png',
        tag: 'Core Capabilities',
        caption: 'Wallets, bank accounts, financial analytics & goals tracking overview',
      },
      {
        src: '/projects/uangku/03-overview-cta.png',
        tag: 'Budget & Metrics',
        caption: 'Monthly budget allocation, bill reminders & platform highlights',
      },
      {
        src: '/projects/uangku/04-auth.png',
        tag: 'Supabase Auth',
        caption: 'Clean authentication portal with Email/Password and Google OAuth',
      },
    ],
  },
  {
    number: '10',
    title: 'Real Estate Catalog Platform',
    category: 'Client Web Project',
    filterCategory: 'Web & Mobile',
    year: '2026',
    platforms: ['Cloudflare Pages', 'Vercel'],
    description:
      'A real estate listing website for a property agent. Features dynamic property synchronization via Google Sheets API, multi-category filtering (Sale/Rent), property detail modals, and direct WhatsApp contact routing.',
    longDescription:
      'Built as a zero-maintenance client web catalog powered by Google Sheets as a lightweight CMS. Property agents update listings directly in spreadsheets while visitors filter by property type and sale/rent status, inspect full specifications inside interactive modals, and initiate WhatsApp inquiries with pre-filled property context.',
    highlights: [
      'Dynamic live inventory synchronization via Google Sheets API without requiring a dedicated CMS backend.',
      'Multi-criteria filtering by property category and transaction type (Sale / Rent) with instant reset.',
      'Interactive property detail modal displaying gallery thumbnails, pricing, location, and direct WhatsApp CTA.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Google Sheets API', 'Cloudflare Pages', 'Vercel'],
    live: 'https://ayenwebsite.pages.dev/',
    deployments: [
      { provider: 'Cloudflare Pages', url: 'https://ayenwebsite.pages.dev/' },
      { provider: 'Vercel', url: 'https://ayenwebsite.vercel.app/' },
    ],
    github: null,
    statusText: 'Live Production',
    gradient: 'from-amber-500/30 via-yellow-500/15 to-transparent',
    accentColor: '#f59e0b',
    gallery: [
      {
        src: '/projects/real-estate/02-listings.png',
        tag: 'Catalog Grid',
        caption: 'Filterable property listings synced dynamically via Google Sheets API',
      },
      {
        src: '/projects/real-estate/01-hero.png',
        tag: 'Landing Hero',
        caption: 'Property agent showcase hero with quick entry to active catalog',
      },
      {
        src: '/projects/real-estate/03-detail-modal.png',
        tag: 'Detail Modal',
        caption: 'Interactive property inspection modal with specs & WhatsApp routing',
      },
    ],
  },
  {
    number: '11',
    title: 'THEDEMIT — Indie Horror Game Studio',
    category: 'Web Design & Development',
    filterCategory: 'Web & Mobile',
    year: '2026',
    platforms: ['Custom Domain'],
    description:
      'A responsive, SEO-optimized website built for an Indonesian indie horror game studio to showcase game titles, media updates, and studio lore with interactive animations.',
    longDescription:
      'Designed and developed for an Indonesian indie horror game studio to establish a moody, atmospheric brand presence. Incorporates Framer Motion micro-interactions, responsive layouts for title showcases and lore sections, and full technical SEO documentation.',
    highlights: [
      'Atmospheric dark UI tailored for indie horror game title reveals and studio lore storytelling.',
      'Framer Motion interactive transitions and responsive media showcases.',
      'Comprehensive SEO optimization strategy backed by a formal project report.',
    ],
    tech: ['React', 'Framer Motion', 'Tailwind CSS', 'SEO Optimization', '.com'],
    live: 'https://thedemit.clampolx.com/',
    deployments: [
      { provider: 'Custom Domain', url: 'https://thedemit.clampolx.com/' },
    ],
    github: null,
    report: 'https://drive.google.com/file/d/1C9kMAKymagNUejfqcuSadV71S19R0qKO/view?usp=sharing',
    statusText: 'Live Production',
    gradient: 'from-rose-500/30 via-pink-500/15 to-transparent',
    accentColor: '#f43f5e',
    coverTheme: 'horror-studio',
    gallery: [],
  },
  {
    number: '12',
    title: 'Express Blog App & Supabase Cloud',
    category: 'Backend & Web App',
    filterCategory: 'Full-Stack',
    year: '2026',
    platforms: ['Supabase Cloud'],
    description:
      'A server-side rendered (SSR) blog web application featuring user registration, JWT authentication via httpOnly cookies, author-restricted CRUD post management, and Markdown rendering with XSS sanitization. Connected to PostgreSQL on Supabase Cloud.',
    longDescription:
      'Full backend-focused Express.js & Node.js SSR blogging engine connected to managed PostgreSQL on Supabase Cloud. Emphasizes web security fundamentals with hashed passwords, httpOnly JWT session cookies, ownership-verified CRUD endpoints, and sanitized Markdown rendering.',
    highlights: [
      'Secure JWT authentication stored in httpOnly cookies with author-level access control middleware.',
      'Server-side EJS templates combined with XSS-sanitized Markdown post rendering.',
      'Cloud-hosted PostgreSQL relational schema powered by Supabase.',
    ],
    tech: ['Express.js', 'Node.js', 'PostgreSQL', 'Supabase', 'JWT', 'EJS'],
    live: null,
    github: 'https://github.com/TricQs/backend-project',
    statusText: 'Active Project',
    gradient: 'from-violet-500/30 via-purple-500/15 to-transparent',
    accentColor: '#8b5cf6',
    coverTheme: 'backend-ssr',
    gallery: [],
  },
  {
    number: '13',
    title: 'Nexus Arcade — Web Games Portal',
    category: 'Web Portal',
    filterCategory: '3D & Games',
    year: '2026',
    platforms: ['Vercel', 'Cloudflare Pages'],
    description:
      'A browser games portal showcasing lightweight HTML5 Canvas minigames (The Backrooms, Neon Rune Dash, Star Rune) with responsive UI layouts and instant zero-download playability.',
    longDescription:
      'Nexus Arcade aggregates custom lightweight browser minigames into a cohesive synthwave-inspired web portal. Every game launches immediately inside the browser with responsive keyboard/pointer controls and zero external dependencies.',
    highlights: [
      'Multi-game browser hub hosting The Backrooms, Neon Rune Dash, and Star Rune Canvas Edition.',
      'Zero-framework vanilla HTML5 Canvas, CSS3, and JavaScript architecture for instant loading.',
      'Deployed across both Vercel and Cloudflare Pages.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'HTML5 Canvas', 'Vercel', 'Cloudflare Pages'],
    live: 'https://nexus-arcade-one.vercel.app/',
    deployments: [
      { provider: 'Vercel', url: 'https://nexus-arcade-one.vercel.app/' },
      { provider: 'Cloudflare Pages', url: 'https://playitnow.pages.dev/' },
    ],
    github: 'https://github.com/TricQs/Gabut',
    statusText: 'Live Demo',
    gradient: 'from-slate-500/30 via-indigo-500/15 to-transparent',
    accentColor: '#94a3b8',
    gallery: [
      {
        src: '/projects/nexus-arcade/01-portal.png',
        tag: 'Arcade Hub',
        caption: 'Browser games portal featuring Backrooms, Rune Dash & Star Rune',
      },
      {
        src: '/projects/nexus-arcade/02-rune-dash.png',
        tag: 'Neon Rune Dash',
        caption: 'Synthwave game launch overlay inside Nexus Arcade',
      },
      {
        src: '/projects/nexus-arcade/03-gameplay.png',
        tag: 'Live Canvas',
        caption: 'Real-time HTML5 Canvas gameplay running directly in the browser',
      },
    ],
  },
  {
    number: '14',
    title: 'VR/AR Human Organ Educational App',
    category: 'Augmented Reality',
    filterCategory: '3D & Games',
    year: '2025',
    platforms: ['Unity AR'],
    description:
      'An AR mobile application for learning human anatomy interactively. Users can place and inspect 3D human organ models in real-world environments.',
    longDescription:
      'An educational Augmented Reality application built in Unity with AR Foundation and C#. Enables students to anchor, rotate, and inspect detailed 3D anatomical organ models directly over physical surfaces using smartphone cameras.',
    highlights: [
      'Real-world plane detection and 3D model placement using Unity AR Foundation.',
      'Interactive organ inspection tailored for visual biology and anatomy learning.',
    ],
    tech: ['Unity', 'AR Foundation', 'C#', '3D Modeling'],
    live: 'https://youtu.be/dluuvq1TVNQ?si=JlrLqoErSI0S02eT',
    github: null,
    statusText: 'Video Demo',
    gradient: 'from-purple-500/30 via-indigo-500/15 to-transparent',
    accentColor: '#a855f7',
    coverTheme: 'ar-3d',
    gallery: [],
  },
  {
    number: '15',
    title: 'GymBar — Fitness Companion Mobile App',
    category: 'Mobile Application',
    filterCategory: 'Web & Mobile',
    year: '2025',
    platforms: ['React Native'],
    description:
      'A fitness mobile application featuring workout tracking routines, exercise guides, and fitness articles to support healthy lifestyle habits.',
    longDescription:
      'Cross-platform mobile fitness companion crafted with React Native and Tailwind-styled mobile components, organizing daily workout plans, exercise form guides, and nutrition/wellness reading materials.',
    highlights: [
      'Structured workout routine tracking and step-by-step exercise guides.',
      'Clean mobile-first UI architecture designed for daily gym companion usage.',
    ],
    tech: ['React Native', 'Tailwind CSS', 'Mobile UI'],
    live: 'https://drive.google.com/drive/folders/1Ahv-Uoyt05LJBmTf4EgQ7P7EQuNxsUsn?usp=drive_link',
    github: null,
    statusText: 'Project Files',
    gradient: 'from-orange-500/30 via-amber-500/15 to-transparent',
    accentColor: '#f97316',
    coverTheme: 'mobile-app',
    gallery: [],
  },
]

const categories = ['All', 'Full-Stack', 'Web & Mobile', '3D & Games', 'Internship']

export default function ProjectsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = useMemo(() => {
    return activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.filterCategory === activeCategory)
  }, [activeCategory])

  return (
    <section
      id="projects"
      ref={ref}
      className="section-padding relative"
    >
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10">
        {/* Header & Responsive Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[#cbd5e1] mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
              01 — Product Exhibits
            </span>
            <ScrollHeading
              className="text-4xl sm:text-5xl md:text-[3.25rem] font-bold mt-2 leading-[1.08] tracking-[-0.035em] text-gradient"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              Selected Engineering Projects
            </ScrollHeading>
            <p className="text-sm text-[#cbd5e1] mt-3 max-w-xl">
              Showcasing live Vercel &amp; Cloudflare deployments, interactive WebGPU/3D experiences, full-stack web apps, and client builds — click any exhibit to inspect its detail gallery.
            </p>
          </motion.div>

          {/* Compact Filter Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="inline-flex flex-wrap items-center gap-1 p-1 sm:p-1.5 border border-white/15 rounded-2xl bg-white/[0.03] backdrop-blur-xl w-fit max-w-full overflow-hidden shadow-lg shrink-0 self-start md:self-auto"
          >
            {categories.map((cat) => (
              <motion.button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                whileTap={{ scaleX: 1.14, scaleY: 0.86 }}
                transition={{ type: 'spring', stiffness: 500, damping: 14, mass: 0.6 }}
                className={`relative px-2.5 sm:px-3.5 h-8 sm:h-9 flex items-center justify-center rounded-xl text-[11px] sm:text-xs font-semibold transition-colors duration-200 cursor-pointer select-none shrink-0 whitespace-nowrap ${
                  activeCategory === cat
                    ? 'text-white font-bold'
                    : 'text-[#cbd5e1] hover:text-[#f5f5f7]'
                }`}
              >
                {activeCategory === cat && (
                  <motion.div
                    layoutId="activeCategoryBg"
                    className="absolute inset-0 rounded-xl z-0"
                    style={{
                      background: 'linear-gradient(135deg, #38bdf8 0%, #6366f1 50%, #a855f7 100%)',
                      border: '1px solid rgba(56, 189, 248, 0.6)',
                      boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.4), 0 4px 14px rgba(56, 189, 248, 0.35)',
                    }}
                    transition={{ type: 'spring', stiffness: 520, damping: 32, mass: 0.45 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {cat === 'All' && (
                    <Layers
                      size={13}
                      className={activeCategory === cat ? 'text-[#08080c]' : 'text-[#cbd5e1]'}
                    />
                  )}
                  {cat}
                </span>
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* High-Performance 60fps Filtered Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const coverSlide = project.gallery?.[0]
              const galleryCount = project.gallery?.length ?? 0

              return (
                <motion.div
                  key={project.number}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1], delay: index * 0.03 }}
                >
                  <ProjectDepth>
                    <Card3D maxRotate={8} className="h-full rounded-2xl">
                      <GlassEffect className="rounded-2xl border border-white/15 h-full relative">
                        <GlowingEffect
                          spread={35}
                          glow={true}
                          disabled={false}
                          proximity={64}
                          inactiveZone={0.01}
                          borderWidth={2}
                        />
                        <article className="group flex flex-col relative overflow-hidden h-full z-10">
                          {/* Top Ambient Glow Bar */}
                          <div className={`absolute top-0 left-0 right-0 h-1 z-20 bg-gradient-to-r ${project.gradient}`} />

                          {/* Uniform 16:10 Top Visual Header (Live Screenshot or Bespoke Architectural Cover) */}
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="relative w-full aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#07090f] group/preview cursor-pointer text-left block shrink-0"
                            aria-label={`Open details for ${project.title}`}
                          >
                            {coverSlide ? (
                              <>
                                <Image
                                  src={coverSlide.src}
                                  alt={`${project.title} preview`}
                                  fill
                                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                  className="object-cover object-top group-hover/preview:scale-105 transition-transform duration-500 ease-out"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#08090e]/90 via-transparent to-black/25 pointer-events-none" />

                                {/* Gallery Count Pill */}
                                <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/70 border border-white/15 backdrop-blur-md text-[10px] font-mono text-[#e2e8f0] inline-flex items-center gap-1.5">
                                  <Images size={11} className="text-[#38bdf8]" />
                                  {galleryCount} {galleryCount === 1 ? 'View' : 'Views'}
                                </span>
                              </>
                            ) : (
                              <div className="w-full h-full group-hover/preview:scale-[1.03] transition-transform duration-500 ease-out">
                                <ProjectCoverArtwork
                                  theme={project.coverTheme}
                                  title={project.title}
                                  accentColor={project.accentColor}
                                />
                              </div>
                            )}

                            {/* Hover Liquid Glass Overlay */}
                            <div className="absolute inset-0 bg-black/45 backdrop-blur-[2px] opacity-0 group-hover/preview:opacity-100 transition-all duration-300 flex items-center justify-center pointer-events-none">
                              <div
                                className="px-3.5 py-2 rounded-full text-white inline-flex items-center gap-1.5 text-xs font-semibold scale-95 group-hover/preview:scale-100 transition-transform duration-300"
                                style={{
                                  background:
                                    'linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, rgba(56, 189, 248, 0.14) 100%)',
                                  backdropFilter: 'blur(16px) saturate(180%)',
                                  WebkitBackdropFilter: 'blur(16px) saturate(180%)',
                                  border: '1px solid rgba(56, 189, 248, 0.45)',
                                  boxShadow: '0 8px 28px rgba(0, 0, 0, 0.5)',
                                }}
                              >
                                <Eye size={13} className="text-[#38bdf8]" />
                                <span>{coverSlide ? 'View Gallery' : 'View Details'}</span>
                              </div>
                            </div>
                          </button>

                          {/* Card Body */}
                          <div className="p-6 flex flex-col flex-1">
                            {/* Number & Status */}
                            <div className="flex items-center justify-between gap-3 mb-3.5">
                              <span className="text-xs font-mono text-[#cbd5e1]">[{project.number}]</span>
                              <span className="text-[11px] px-2.5 py-0.5 rounded-full border border-white/15 text-[#cbd5e1] bg-white/[0.04] backdrop-blur-sm flex items-center gap-1.5 font-medium">
                                <span
                                  className="w-1.5 h-1.5 rounded-full"
                                  style={{
                                    background: project.accentColor,
                                    boxShadow: `0 0 8px ${project.accentColor}`,
                                  }}
                                />
                                {project.statusText}
                              </span>
                            </div>

                            {/* Title (clickable to open detail modal) */}
                            <h3
                              onClick={() => setSelectedProject(project)}
                              className="text-lg sm:text-xl font-bold text-[#f5f5f7] group-hover:text-white transition-colors duration-300 mb-2 leading-snug tracking-tight card3d-layer-1 cursor-pointer"
                              style={{ fontFamily: 'var(--font-space-grotesk)' }}
                            >
                              {project.title}
                            </h3>

                            {/* Category & Hosting Platform Badges */}
                            <div className="flex flex-wrap items-center gap-1.5 mb-3.5">
                              <span className="text-[11px] text-[#cbd5e1] font-mono tracking-wide mr-1">
                                {project.category}
                              </span>
                              {project.platforms?.slice(0, 2).map((platform) => (
                                <span
                                  key={platform}
                                  className="text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#38bdf8]/10 border border-[#38bdf8]/25 text-[#7dd3fc]"
                                >
                                  {platform}
                                </span>
                              ))}
                            </div>

                            {/* Description */}
                            <p className="text-xs text-[#cbd5e1] leading-relaxed mb-5 flex-1">
                              {project.description}
                            </p>

                            {/* Tech Pills */}
                            <div className="flex flex-wrap gap-1.5 mb-5 card3d-layer-2">
                              {project.tech.map((t) => (
                                <span
                                  key={t}
                                  className="px-2.5 py-1 rounded-lg text-[10px] font-medium border border-white/10 text-[#cbd5e1] bg-white/[0.02]"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>

                            {/* Action Links */}
                            <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-white/10 mt-auto card3d-layer-1">
                              <Magnetic strength={0.18}>
                                <motion.button
                                  type="button"
                                  onClick={() => setSelectedProject(project)}
                                  whileTap={{ scaleX: 1.08, scaleY: 0.92 }}
                                  transition={{ type: 'spring', stiffness: 500, damping: 14 }}
                                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#08080c] bg-[#38bdf8] hover:bg-[#7dd3fc] px-3.5 py-2 rounded-xl transition-colors shadow-md cursor-pointer"
                                >
                                  {galleryCount > 0 ? (
                                    <>
                                      <Images size={13} /> Details ({galleryCount})
                                    </>
                                  ) : (
                                    <>
                                      <Eye size={13} /> View Details
                                    </>
                                  )}
                                </motion.button>
                              </Magnetic>

                              {project.live && (
                                <Magnetic strength={0.18}>
                                  <motion.a
                                    href={project.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileTap={{ scaleX: 1.08, scaleY: 0.92 }}
                                    transition={{ type: 'spring', stiffness: 500, damping: 14 }}
                                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f5f5f7] hover:text-white border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] px-3.5 py-2 rounded-xl transition-all"
                                  >
                                    {project.statusText === 'Video Demo' ? (
                                      <>
                                        <PlayCircle size={13} /> Demo
                                      </>
                                    ) : (
                                      <>
                                        <ExternalLink size={13} /> Live
                                      </>
                                    )}
                                  </motion.a>
                                </Magnetic>
                              )}

                              {project.report && (
                                <Magnetic strength={0.18}>
                                  <motion.a
                                    href={project.report}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileTap={{ scaleX: 1.08, scaleY: 0.92 }}
                                    transition={{ type: 'spring', stiffness: 500, damping: 14 }}
                                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f5f5f7] hover:text-white border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] px-3.5 py-2 rounded-xl transition-all"
                                  >
                                    <FileText size={13} /> Report
                                  </motion.a>
                                </Magnetic>
                              )}

                              {project.github && (
                                <Magnetic strength={0.18}>
                                  <motion.a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileTap={{ scaleX: 1.08, scaleY: 0.92 }}
                                    transition={{ type: 'spring', stiffness: 500, damping: 14 }}
                                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f5f5f7] hover:text-white border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] px-3.5 py-2 rounded-xl transition-all"
                                  >
                                    <GitBranch size={13} /> Code
                                  </motion.a>
                                </Magnetic>
                              )}
                            </div>
                          </div>
                        </article>
                      </GlassEffect>
                    </Card3D>
                  </ProjectDepth>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Interactive Project Detail & Website Screenshot Gallery Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
