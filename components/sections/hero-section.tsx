'use client'

import React, { useState, useEffect, useCallback, useRef } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  School,
  Cpu,
  Database,
  Code2,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { HeroSpotlight } from '@/components/ui/hero-spotlight'
import { ParticleLogoCanvas } from '@/components/effects/particle-logo-canvas'
import { SectionBackdropImage } from '@/components/ui/section-backdrop-image'

export interface HeroSlide {
  id: string
  number: string
  badgeText: string
  badgeIcon: React.ElementType
  badgeStyle: string
  titlePrefix: string
  highlightText: string
  subtitleLine1: string
  subtitleLine2: string
  accentGradient: string
  mediaPreview?: string
  darkPalette: string[]
  lightPalette: string[]
  dotClass: string
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'core-engineering',
    number: '01',
    badgeText: 'NEELSTACK · TECHNOLOGY. PRODUCTS. INTELLIGENCE.',
    badgeIcon: Code2,
    badgeStyle:
      'border-blue-500/40 bg-blue-500/10 text-blue-600 dark:border-cyan-400/50 dark:bg-cyan-950/60 dark:text-cyan-300 shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_rgba(6,182,212,0.6)]',
    titlePrefix: 'Intelligent Software',
    highlightText: '& AI Platforms for Growth',
    subtitleLine1:
      'An Indian technology & product innovation company building proprietary platforms (DhruvaOS & ToolVines),',
    subtitleLine2:
      'delivering enterprise software & AI engineering, IT staffing, and institutional digital infrastructure.',
    accentGradient:
      'from-blue-700 via-indigo-600 to-violet-700 dark:from-cyan-300 dark:via-blue-400 dark:to-indigo-300',
    darkPalette: ['#38bdf8', '#60a5fa', '#93c5fd', '#818cf8', '#ffffff'],
    lightPalette: ['#0284c7', '#2563eb', '#3b82f6', '#1d4ed8', '#4338ca'],
    dotClass: 'bg-blue-600 dark:bg-cyan-400 shadow-[0_0_10px_rgba(37,99,235,0.6)]',
  },
  {
    id: 'ai-agents',
    number: '02',
    badgeText: 'TECHNOLOGY SERVICES · AI, DATA OPS & IT STAFFING',
    badgeIcon: Sparkles,
    badgeStyle:
      'border-indigo-500/40 bg-indigo-500/10 text-indigo-600 dark:border-indigo-400/50 dark:bg-indigo-950/60 dark:text-indigo-300 shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_rgba(99,102,241,0.6)]',
    titlePrefix: 'AI Systems, Software Dev',
    highlightText: '& Vetted IT Engineering Talent',
    subtitleLine1:
      'Production LLM/RAG pipelines, autonomous agents, custom web/cloud platforms, multilingual AI data operations,',
    subtitleLine2:
      'and flexible IT contract developers, dedicated engineering pods, and B2B recruitment partnerships.',
    accentGradient:
      'from-blue-700 via-indigo-600 to-purple-700 dark:from-cyan-300 dark:via-blue-400 dark:to-violet-300',
    darkPalette: ['#a855f7', '#818cf8', '#c084fc', '#38bdf8', '#ffffff'],
    lightPalette: ['#7c3aed', '#6366f1', '#4f46e5', '#9333ea', '#2563eb'],
    dotClass: 'bg-indigo-600 dark:bg-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.6)]',
  },
  {
    id: 'dhruvaos',
    number: '03',
    badgeText: 'FLAGSHIP PRODUCT · EDUCATION ERP IN QA & PILOT ACCESS',
    badgeIcon: School,
    badgeStyle:
      'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:border-emerald-400/50 dark:bg-emerald-950/60 dark:text-emerald-300 shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_rgba(16,185,129,0.6)]',
    titlePrefix: 'DhruvaOS — Modular',
    highlightText: 'Education Operating System',
    subtitleLine1:
      'EducationOS ERP currently in QA testing & pilot school onboarding — unifying admissions, fees, and attendance',
    subtitleLine2:
      'with tenant-isolated multi-campus AI workflows before expanding modularly on our long-term platform roadmap.',
    accentGradient:
      'from-emerald-700 via-teal-700 to-emerald-700 dark:from-emerald-300 dark:via-teal-300 dark:to-cyan-300',
    darkPalette: ['#34d399', '#2dd4bf', '#10b981', '#6ee7b7', '#ffffff'],
    lightPalette: ['#059669', '#0d9488', '#10b981', '#047857', '#0f766e'],
    dotClass: 'bg-emerald-600 dark:bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.6)]',
  },
  {
    id: 'saas-platforms',
    number: '04',
    badgeText: 'DIGITAL PRODUCTS · LIVE CLIENT-SIDE WASM PLATFORM',
    badgeIcon: Cpu,
    badgeStyle:
      'border-violet-500/40 bg-violet-500/10 text-violet-600 dark:border-violet-400/50 dark:bg-violet-950/60 dark:text-violet-300 shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_rgba(139,92,246,0.6)]',
    titlePrefix: 'ToolVines Live Utilities &',
    highlightText: 'Multi-Tenant SaaS Platforms',
    subtitleLine1:
      'From our live browser-native ToolVines WASM suite to multi-tenant PostgreSQL Row-Level Security (RLS) backends,',
    subtitleLine2:
      'engineered with FastAPI microservices and clean Next.js 16 architecture built for security and speed.',
    accentGradient:
      'from-violet-700 via-purple-700 to-indigo-700 dark:from-violet-300 dark:via-purple-300 dark:to-indigo-300',
    darkPalette: ['#c084fc', '#e879f9', '#a855f7', '#818cf8', '#ffffff'],
    lightPalette: ['#9333ea', '#c026d3', '#7e22ce', '#6b21a8', '#4f46e5'],
    dotClass: 'bg-violet-600 dark:bg-purple-400 shadow-[0_0_10px_rgba(139,92,246,0.6)]',
  },
  {
    id: 'modernization',
    number: '05',
    badgeText: 'GOV, INNOVATION & CAPACITY BUILDING',
    badgeIcon: Database,
    badgeStyle:
      'border-amber-500/40 bg-amber-500/10 text-amber-600 dark:border-amber-400/50 dark:bg-amber-950/60 dark:text-amber-300 shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_rgba(245,158,11,0.6)]',
    titlePrefix: 'Applied R&D, Training &',
    highlightText: 'Institutional Modernization',
    subtitleLine1:
      'Supporting government digital initiatives, school digitization, technical fellowships in Uttar Pradesh,',
    subtitleLine2:
      'and phased legacy-to-cloud modernization with strict security and rollback safeguards.',
    accentGradient:
      'from-amber-700 via-orange-600 to-rose-700 dark:from-amber-300 dark:via-orange-300 dark:to-yellow-300',
    darkPalette: ['#fbbf24', '#f97316', '#f59e0b', '#fb923c', '#ffffff'],
    lightPalette: ['#d97706', '#ea580c', '#b45309', '#c2410c', '#e11d48'],
    dotClass: 'bg-amber-600 dark:bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.6)]',
  },
]

const AUTOPLAY_INTERVAL = 5500 // 5.5 seconds per slide

// 3D Kinetic Slide Animation Variants
const slide3DVariants: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    y: direction > 0 ? 22 : -22,
    rotateX: direction > 0 ? 14 : -14,
    scale: 0.96,
    filter: 'blur(6px)',
  }),
  center: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.42,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
  exit: (direction: number) => ({
    opacity: 0,
    y: direction > 0 ? -22 : 22,
    rotateX: direction > 0 ? -14 : 14,
    scale: 0.96,
    filter: 'blur(6px)',
    transition: {
      duration: 0.34,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
}

export function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState<number>(1)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartXRef = useRef<number | null>(null)
  const touchStartYRef = useRef<number | null>(null)
  const pauseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const goToNext = useCallback(() => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length)
  }, [])

  const goToPrev = useCallback(() => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
  }, [])

  const goToSlide = useCallback(
    (targetIdx: number) => {
      if (targetIdx === currentIndex) return
      // When wrapping from 4 to 0, or moving forward, keep forward direction
      const newDirection = targetIdx > currentIndex || (currentIndex === HERO_SLIDES.length - 1 && targetIdx === 0) ? 1 : -1
      setDirection(newDirection)
      setCurrentIndex(targetIdx)
    },
    [currentIndex]
  )

  // Respect prefers-reduced-motion on mount
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsPaused(true)
    }
  }, [])

  // Auto-rotation timer: continuously cycles 1 -> 2 -> 3 -> 4 -> 5 -> 1 -> 2 -> 3 -> 4 -> 5...
  useEffect(() => {
    if (isPaused) return

    const timer = setInterval(() => {
      goToNext()
    }, AUTOPLAY_INTERVAL)

    return () => clearInterval(timer)
  }, [isPaused, goToNext, currentIndex])

  // Scoped keyboard navigation for carousel controls
  const handleControlsKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goToNext()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goToPrev()
    }
  }

  // Mobile Touch swipe support with vertical scroll passthrough
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true)
    touchStartXRef.current = e.touches[0].clientX
    touchStartYRef.current = e.touches[0].clientY
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current !== null && touchStartYRef.current !== null) {
      const touchEndX = e.changedTouches[0].clientX
      const touchEndY = e.changedTouches[0].clientY
      const diffX = touchStartXRef.current - touchEndX
      const diffY = touchStartYRef.current - touchEndY

      // Only transition slides if the horizontal swipe is distinct and greater than vertical scroll
      if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY) * 1.4) {
        if (diffX > 0) {
          goToNext()
        } else {
          goToPrev()
        }
      }
      touchStartXRef.current = null
      touchStartYRef.current = null
    }

    if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current)
    pauseTimeoutRef.current = setTimeout(() => {
      setIsPaused(false)
    }, 2000)
  }

  const currentSlide = HERO_SLIDES[currentIndex]
  const BadgeIcon = currentSlide.badgeIcon

  return (
    <HeroSpotlight
      className="relative overflow-hidden pt-20 pb-6 sm:pt-24 sm:pb-8 md:pt-26 md:pb-8 lg:pt-26 lg:pb-10 xl:pt-28 xl:pb-14"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Architectural glass depth backdrop (homepage hero only) */}
      <SectionBackdropImage
        lightSrc="/images/backgrounds/hero-architecture-light.webp"
        darkSrc="/images/backgrounds/hero-architecture-dark.webp"
        priority
        maskClassName="[mask-image:radial-gradient(ellipse_92%_85%_at_64%_42%,black_30%,transparent_90%)]"
        lightOpacityClass="opacity-85"
        darkOpacityClass="opacity-80"
        scrimClassName="bg-gradient-to-r from-background/85 via-background/35 to-transparent"
        className="z-0"
      />

      {/* Subtle Grid Overlay */}
      <div
        className="absolute inset-0 bg-grid-pattern opacity-[0.04] dark:opacity-[0.12] pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Ambient mesh glow */}
      <div
        className="absolute inset-0 ambient-mesh-glow opacity-15 dark:opacity-30 pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* 
        PREV & NEXT ARROWS (Ultra-wide 2xl screens only to prevent crowding container):
      */}
      <div className="hidden 2xl:flex absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none z-30 w-full max-w-[96rem] mx-auto px-6 items-center justify-between">
        {/* Prev Arrow */}
        <button
          type="button"
          onClick={goToPrev}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          aria-label="Previous capability slide"
          className="pointer-events-auto cursor-pointer flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/80 dark:border-slate-800 text-muted-foreground/80 hover:text-foreground dark:hover:text-cyan-300 hover:bg-slate-100 dark:hover:bg-slate-900/90 shadow-sm transition-all focus-visible:outline-none"
        >
          <ChevronLeft className="h-6 w-6 stroke-[2.2] rtl:rotate-180" />
        </button>

        {/* Next Arrow */}
        <button
          type="button"
          onClick={goToNext}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          aria-label="Next capability slide"
          className="pointer-events-auto cursor-pointer flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/80 dark:border-slate-800 text-muted-foreground/80 hover:text-foreground dark:hover:text-cyan-300 hover:bg-slate-100 dark:hover:bg-slate-900/90 shadow-sm transition-all focus-visible:outline-none"
        >
          <ChevronRight className="h-6 w-6 stroke-[2.2] rtl:rotate-180" />
        </button>
      </div>

      <Container className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">

          {/* Left Column: 3D Kinetic Dynamic Headline & CTAs (Spacious & Balanced) */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-5 sm:gap-6">

            {/* Snug Responsive 3D Kinetic Dynamic Headline Area */}
            <div
              className="w-full min-h-[170px] sm:min-h-[185px] md:min-h-[200px] flex flex-col justify-center items-center lg:items-start px-0"
              style={{ perspective: 1200 }}
            >
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={currentSlide.id}
                  custom={direction}
                  variants={slide3DVariants}
                  initial={false}
                  animate="center"
                  exit="exit"
                  style={{ transformStyle: 'preserve-3d' }}
                  className="w-full flex flex-col items-center lg:items-start gap-3 sm:gap-3.5"
                >
                  {/* Dynamic Category Badge */}
                  <div
                    className={`inline-flex items-center gap-2 rounded-full border-2 px-3.5 sm:px-4 py-1.5 text-xs font-mono font-bold backdrop-blur-md transition-all cursor-default max-w-full ${currentSlide.badgeStyle}`}
                  >
                    <BadgeIcon className="h-3.5 w-3.5 shrink-0 animate-pulse" />
                    <span className="tracking-tight text-center truncate sm:whitespace-normal">
                      {currentSlide.badgeText}
                    </span>
                  </div>

                  {/* Main Dynamic 3D Headline (Clean, Natural Wrap, Never Cramped) */}
                  <h1 className="font-heading text-3xl sm:text-4xl md:text-[2.65rem] lg:text-[2.85rem] xl:text-[3.15rem] font-bold tracking-tight text-slate-950 dark:text-white leading-[1.15] text-3d-headline flex flex-col items-center lg:items-start max-w-xl">
                    <span className="block">{currentSlide.titlePrefix}</span>{' '}
                    <span
                      className={`block bg-gradient-to-r ${currentSlide.accentGradient} bg-clip-text text-transparent pb-0.5`}
                    >
                      {currentSlide.highlightText}
                    </span>
                  </h1>

                  {/* Main Dynamic Subtitle */}
                  <p className="max-w-xl text-[15px] sm:text-base md:text-[17px] leading-[1.65] text-slate-700 dark:text-slate-200 font-sans font-normal text-center lg:text-left">
                    <span className="sm:block">{currentSlide.subtitleLine1} </span>
                    <span className="sm:block">{currentSlide.subtitleLine2}</span>
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slide Pagination Dots & Compact Nav Controls */}
            <div
              className="flex items-center justify-center lg:justify-start gap-2 select-none my-1"
              onKeyDown={handleControlsKeyDown}
            >
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous capability slide"
                className="h-7 w-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-cyan-300 hover:bg-slate-200/60 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-1">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === currentIndex
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className="min-h-6 min-w-6 p-1.5 cursor-pointer flex items-center justify-center focus-visible:outline-none"
                    >
                      <span
                        className={`h-2 rounded-full transition-all duration-300 block ${
                          isActive
                            ? `w-7 shadow-xs ${slide.dotClass}`
                            : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-500'
                        }`}
                      />
                    </button>
                  )
                })}
              </div>

              <button
                type="button"
                onClick={goToNext}
                aria-label="Next capability slide"
                className="h-7 w-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-cyan-300 hover:bg-slate-200/60 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Rock-Solid Stationary CTA Buttons */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mt-1 sm:mt-2 w-full sm:w-auto max-w-sm sm:max-w-none"
            >
              <div className="w-full sm:w-auto">
                <Button
                  asChild
                  variant="3d-yellow"
                  size="lg"
                  className="w-full sm:w-auto h-12.5 sm:h-13 px-7 sm:px-8 text-[15px] sm:text-base rounded-xl flex items-center justify-center gap-2 font-bold shadow-md"
                >
                  <Link href="/contact" className="flex items-center justify-center gap-2">
                    <Sparkles className="h-4 w-4" />
                    <span>Start a Project</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>

              <div className="w-full sm:w-auto">
                <Button
                  asChild
                  variant="3d-secondary"
                  size="lg"
                  className="w-full sm:w-auto h-12.5 sm:h-13 px-7 sm:px-8 text-[15px] sm:text-base rounded-xl flex items-center justify-center gap-2 font-bold"
                >
                  <Link href="/products" className="flex items-center justify-center gap-2">
                    <span>Explore Products</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </motion.div>

            {/* Clean Tactile Trust Badges */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3 pt-2 text-xs font-semibold text-slate-700 dark:text-slate-300 max-w-2xl"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-xs shadow-2xs">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                100% Client Code &amp; IP Ownership
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-xs shadow-2xs">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                Direct Senior Engineer Access
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-xs shadow-2xs">
                <ShieldCheck className="h-3.5 w-3.5 text-cyan-500 shrink-0" />
                20-Min Call · 1-Business-Day Reply
              </span>
            </motion.div>

          </div>

          {/* Right Column: Interactive Particle Logo Matrix (Bold, Commanding & Free Floating) */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 xl:col-span-5 flex flex-col items-center justify-center relative w-full h-[320px] sm:h-[380px] md:h-[440px] lg:h-[480px] xl:h-[510px]"
          >
            {/* Subtle Ethereal Ambient Glow behind floating particles */}
            <div className="absolute inset-0 -z-10 bg-radial from-primary/10 via-indigo-500/5 to-transparent blur-3xl rounded-full scale-95 pointer-events-none" />

            <ParticleLogoCanvas
              src="/logo-mark-dark.png"
              particleSize={2.4}
              densityStep={3}
              maxContentWidth={460}
              maxContentHeight={460}
              darkPalette={currentSlide.darkPalette}
              lightPalette={currentSlide.lightPalette}
              repulseRadius={85}
              repulseStrength={7.5}
              clickShockwave={true}
              shockwaveRadius={210}
              shockwaveStrength={24}
              className="w-full h-full"
              ariaLabel="NeelStack interactive neural logo matrix"
            />

            {/* Quick Ecosystem Pillars Strip Anchored Under Visual */}
            <div className="w-full max-w-md mt-2 grid grid-cols-2 gap-2 px-2">
              <Link
                href="/products/dhruvaos"
                className="rounded-xl border border-violet-500/30 bg-card/85 dark:bg-[#0d1022]/85 backdrop-blur-md px-3 py-2 text-left hover:border-violet-500/60 transition-all shadow-2xs"
              >
                <span className="text-[10px] font-mono font-bold text-violet-600 dark:text-violet-400 block uppercase">
                  Flagship Product
                </span>
                <span className="text-xs font-bold text-foreground">
                  DhruvaOS · EducationOS QA
                </span>
              </Link>
              <Link
                href="/products/toolvines"
                className="rounded-xl border border-emerald-500/30 bg-card/85 dark:bg-[#0a1816]/85 backdrop-blur-md px-3 py-2 text-left hover:border-emerald-500/60 transition-all shadow-2xs"
              >
                <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 block uppercase">
                  Live Utility Suite
                </span>
                <span className="text-xs font-bold text-foreground">
                  ToolVines · WASM Platform
                </span>
              </Link>
            </div>
          </motion.div>

        </div>

        {/* Subtle Mobile Scroll Cue to Bridge Viewport Void */}
        <motion.div
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center pt-6 sm:pt-8 select-none"
        >
          <a
            href="#trust-strip"
            className="group flex flex-col items-center gap-1 text-xs font-mono font-medium tracking-wider uppercase text-slate-400/80 hover:text-slate-600 dark:text-slate-500 dark:hover:text-cyan-400 transition-colors cursor-pointer"
            aria-label="Scroll to explore ecosystem"
          >
            <span>Explore Ecosystem</span>
            <ChevronDown className="h-3.5 w-3.5 animate-bounce text-slate-400 dark:text-slate-500 group-hover:text-primary transition-colors" />
          </a>
        </motion.div>
      </Container>
    </HeroSpotlight>
  )
}
