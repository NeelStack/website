'use client'

import React from 'react'
import { CheckCircle2, Mail, ArrowUpRight } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { CopyEmailButton } from '@/components/ui/copy-email-button'
import type { LeadSubmissionResult } from '@/lib/form-submit'

export interface LeadSubmissionStatusProps {
  cardRef?: React.RefObject<HTMLDivElement | null>
  mode: LeadSubmissionResult['mode']
  mailtoUrl?: string
  successTitle: string
  successDescription: string
  resetLabel: string
  onReset: () => void
  onEditDraft?: () => void
}

/**
 * Renders the post-submission status card for static lead forms, distinguishing
 * confirmed endpoint delivery from a client-side mailto draft handoff.
 */
export function LeadSubmissionStatus({
  cardRef,
  mode,
  mailtoUrl,
  successTitle,
  successDescription,
  resetLabel,
  onReset,
  onEditDraft,
}: LeadSubmissionStatusProps) {
  const isMailtoFallback = mode === 'mailto'
  const safeMailtoUrl = mailtoUrl?.startsWith('mailto:') ? mailtoUrl : undefined

  return (
    <div
      ref={cardRef}
      tabIndex={-1}
      role="status"
      aria-live="polite"
      className={
        isMailtoFallback
          ? 'rounded-2xl border border-amber-500/35 bg-amber-500/10 p-8 text-center space-y-4 shadow-xl backdrop-blur-md outline-none animate-in fade-in zoom-in-95 duration-300'
          : 'rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center space-y-4 shadow-xl backdrop-blur-md outline-none animate-in fade-in zoom-in-95 duration-300'
      }
    >
      <div
        className={
          isMailtoFallback
            ? 'mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/20 border border-amber-500/35'
            : 'mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-500/30'
        }
      >
        {isMailtoFallback ? (
          <Mail className="h-7 w-7 text-amber-700 dark:text-amber-400" />
        ) : (
          <CheckCircle2 className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
        )}
      </div>

      <h3 className="font-heading text-xl font-bold text-foreground">
        {isMailtoFallback ? 'Send Your Pre-Filled Email Draft to Complete' : successTitle}
      </h3>

      <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
        {isMailtoFallback
          ? 'Automatic web-form delivery is not active yet, so this inquiry has not been sent automatically. Please click Send in your opened email draft, or use the draft button below.'
          : successDescription}
      </p>

      {isMailtoFallback && (
        <p className="text-xs text-muted-foreground">
          Direct email (click to copy): <CopyEmailButton />
        </p>
      )}

      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
        {isMailtoFallback && safeMailtoUrl && (
          <a href={safeMailtoUrl} className={buttonVariants({ variant: 'default', size: 'sm' })}>
            Open Email Draft
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={isMailtoFallback && onEditDraft ? onEditDraft : onReset}
        >
          {isMailtoFallback ? 'Back to Form' : resetLabel}
        </Button>
      </div>
    </div>
  )
}
