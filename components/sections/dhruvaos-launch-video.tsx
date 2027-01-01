'use client'

import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX, Play, Pause } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DhruvaOSLaunchVideoProps {
  className?: string
  /** Start playing (muted) once the video scrolls into view. */
  autoPlay?: boolean
}

/**
 * The DhruvaOS launch film in a phone frame. It loads only when it comes into view,
 * plays muted, and the visitor can turn the sound on or pause it.
 */
export function DhruvaOSLaunchVideo({ className, autoPlay = true }: DhruvaOSLaunchVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [src, setSrc] = useState<string | undefined>(undefined)

  const [inView, setInView] = useState(false)

  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) setSrc('/videos/dhruvaos-launch.mp4')
      },
      { threshold: 0.35 },
    )
    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !src) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (inView && autoPlay && !reduceMotion) {
      video.play().catch(() => setPlaying(false))
    } else if (!inView && !video.paused) {
      video.pause()
    }
  }, [inView, src, autoPlay])

  const toggleSound = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setMuted(video.muted)
    if (!video.muted && video.paused) {
      video.play().catch(() => undefined)
    }
  }

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (!src) {
      setSrc('/videos/dhruvaos-launch.mp4')
      return
    }
    if (video.paused) {
      video.play().catch(() => undefined)
    } else {
      video.pause()
    }
  }

  return (
    <div ref={frameRef} className={cn('relative mx-auto w-full max-w-[300px] sm:max-w-[320px]', className)}>
      {/* Soft glow behind the phone */}
      <div
        className="pointer-events-none absolute -inset-10 rounded-[3rem] bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.45),rgba(34,211,238,0.18)_45%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />
      <div className="relative rounded-[2.4rem] border border-white/15 bg-[#05060f] p-2 shadow-[0_30px_80px_-20px_rgba(79,70,229,0.55)]">
        <div className="relative overflow-hidden rounded-[2rem] bg-black aspect-[9/16]">
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={src}
            poster="/images/dhruvaos/launch-poster.webp"
            muted
            loop
            playsInline
            preload="none"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            aria-label="DhruvaOS launch film: one app for schools, coaching centres, shops and other businesses"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 bg-gradient-to-t from-black/70 to-transparent">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              aria-label={playing ? 'Pause the launch film' : 'Play the launch film'}
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-px" />}
            </button>
            <button
              type="button"
              onClick={toggleSound}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/15 px-3 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              aria-label={muted ? 'Turn the sound on' : 'Turn the sound off'}
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              {muted ? 'Sound on' : 'Sound off'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
