'use client'

import React from 'react'

interface BotHoneypotFieldProps {
  value: string
  onChange: (value: string) => void
  id?: string
}

/**
 * Off-screen honeypot trap ignored by screen readers and keyboard navigation.
 * Automated bots that populate hidden URL/website inputs are blocked client-side.
 */
export function BotHoneypotField({ value, onChange, id = 'company-website-trap' }: BotHoneypotFieldProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0"
    >
      <label htmlFor={id}>Company Website</label>
      <input
        id={id}
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}
