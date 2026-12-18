'use client'

import { useEffect } from 'react'
import type Lenis from 'lenis'

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Native touch scrolling on mobile/tablet avoids continuous RAF loop and keeps TBT minimal.
    if (!window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches) return

    let lenis: Lenis | null = null
    let cancelled = false

    const initOnFirstWheel = async () => {
      if (cancelled || lenis) return
      const { default: LenisConstructor } = await import('lenis')
      if (cancelled) return
      lenis = new LenisConstructor({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        autoRaf: true,
      })
    }

    window.addEventListener('wheel', initOnFirstWheel, { passive: true, once: true })

    return () => {
      cancelled = true
      window.removeEventListener('wheel', initOnFirstWheel)
      lenis?.destroy()
    }
  }, [])

  return <>{children}</>
}
