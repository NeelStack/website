'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { X, Cookie } from 'lucide-react'
import { Button } from './button'

export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    const savedConsent = localStorage.getItem('neelstack_cookie_consent')
    if (!savedConsent) {
      setShowBanner(true)
    }
  }, [])

  const handleAcceptAll = () => {
    const consent = { essential: true, analytics: true, marketing: true }
    localStorage.setItem('neelstack_cookie_consent', JSON.stringify(consent))
    setShowBanner(false)
    window.dispatchEvent(new CustomEvent('cookie-consent-updated', { detail: consent }))
  }

  const handleRejectAll = () => {
    const consent = { essential: true, analytics: false, marketing: false }
    localStorage.setItem('neelstack_cookie_consent', JSON.stringify(consent))
    setShowBanner(false)
    window.dispatchEvent(new CustomEvent('cookie-consent-updated', { detail: consent }))
  }

  if (!showBanner) return null

  return (
    <div
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 z-40 flex w-auto sm:w-[360px] max-w-[360px] mx-auto sm:mx-0 flex-col gap-3 rounded-2xl border-2 border-border/80 bg-card/98 dark:bg-slate-950/98 p-4 sm:p-5 shadow-2xl backdrop-blur-2xl transition-all duration-300 animate-in slide-in-from-bottom-4 fade-in tactile-card-3d"
      role="dialog"
      aria-label="Cookie consent"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-bold text-foreground">
          <Cookie className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
          <span>Cookie &amp; Privacy Preferences</span>
        </div>
        <button
          type="button"
          onClick={handleRejectAll}
          className="cursor-pointer text-muted-foreground hover:text-foreground hover:bg-muted/80 rounded-lg transition-colors p-1 shrink-0"
          aria-label="Decline and close"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p className="text-xs text-muted-foreground leading-relaxed">
        We use essential cookies and privacy-first analytics to ensure fast performance and enhance your experience. No third-party ad trackers are used. Learn more in our{' '}
        <Link href="/privacy" className="font-semibold text-primary hover:underline">
          Privacy Policy
        </Link>.
      </p>

      <div className="flex items-center gap-2.5 pt-1">
        <Button
          type="button"
          onClick={handleAcceptAll}
          size="sm"
          className="h-9 flex-1 bg-primary text-xs font-extrabold text-primary-foreground hover:bg-primary/95 shadow-sm rounded-xl cursor-pointer"
        >
          Accept all
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleRejectAll}
          className="h-9 flex-1 border-border/80 text-xs font-semibold text-foreground/80 hover:text-foreground rounded-xl cursor-pointer"
        >
          Essential only
        </Button>
      </div>
    </div>
  )
}
