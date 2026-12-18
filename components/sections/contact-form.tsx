'use client'

import React, { useState, useRef, useEffect, useCallback, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { CopyEmailButton } from '@/components/ui/copy-email-button'
import { CheckCircle2, AlertCircle, RefreshCw, School, Sparkles, Building2, Layers } from 'lucide-react'

const WHAT_DO_YOU_NEED_OPTIONS = [
  'Custom Software & ERP Development',
  'AI Systems, RAG & Autonomous Agents',
  'Cloud Architecture & Legacy Modernization',
  'IT Recruitment, Contract Developers & Pods',
  'AI Model Evaluation & Data Annotation',
  'Government & Institutional Digitization',
  'Vendor Subcontracting & Systems Integration',
  'DhruvaOS School Operating System Pilot',
  'Training, Fellowships & Applied R&D Collaboration',
  'General Inquiry / Other',
]

const DHRUVA_ROLES = [
  'Principal / Head of Institution',
  'School Owner / Director / Trustee',
  'Academic Coordinator / Vice Principal',
  'Administrator / Registrar',
  'IT Head / System Admin',
  'Management Committee Member',
  'Other Educational Leader',
]

const DHRUVA_INSTITUTION_TYPES = [
  'K-12 School (CBSE Affiliated)',
  'K-12 School (ICSE / ISC Affiliated)',
  'State Board School',
  'International / IB / Cambridge School',
  'Degree College / University',
  'Multi-Campus Educational Trust',
  'Coaching / Training Academy',
]

import { validateContactForm, isValidEmail, isValidPhone, isSpamSubmission } from '@/lib/validation'
import { submitLeadForm } from '@/lib/form-submit'
import { BotHoneypotField } from '@/components/ui/honeypot-field'

function ContactFormInner() {
  const searchParams = useSearchParams()
  const isDhruvaParam = searchParams.get('product') === 'dhruvaos' || 
                        searchParams.get('mode') === 'dhruvaos' ||
                        searchParams.get('subject')?.toLowerCase().includes('dhruvaos')

  const [mode, setMode] = useState<'general' | 'dhruvaos'>(isDhruvaParam ? 'dhruvaos' : 'general')
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [honeypot, setHoneypot] = useState('')
  const mountedAtRef = useRef<number>(0)

  useEffect(() => {
    mountedAtRef.current = Date.now()
  }, [])

  // Form values state for real-time reactivity
  const [formDataState, setFormDataState] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    need: '',
    message: '',
    institutionName: '',
    role: DHRUVA_ROLES[0],
    institutionType: DHRUVA_INSTITUTION_TYPES[0],
    city: '',
  })

  const formRef = useRef<HTMLFormElement>(null)
  const firstInputRef = useRef<HTMLInputElement>(null)
  const formContainerRef = useRef<HTMLDivElement>(null)
  const successCardRef = useRef<HTMLDivElement>(null)
  const errorBannerRef = useRef<HTMLDivElement>(null)

  // Dynamically sync form fields with incoming query parameters
  useEffect(() => {
    if (isDhruvaParam) {
      setMode('dhruvaos')
    }

    const serviceParam = searchParams.get('service')?.toLowerCase()
    const subjectParam = searchParams.get('subject')
    const inquiryParam = searchParams.get('inquiry')?.toLowerCase()

    setFormDataState((prev) => {
      let nextNeed = prev.need
      let nextMessage = prev.message

      if (serviceParam) {
        if (serviceParam.includes('contract') || serviceParam.includes('pod') || serviceParam.includes('dedicated') || serviceParam.includes('staff') || serviceParam.includes('recruit')) {
          nextNeed = 'IT Recruitment, Contract Developers & Pods'
        } else if (serviceParam.includes('evaluation') || serviceParam.includes('annotation') || serviceParam.includes('rlhf') || serviceParam.includes('data')) {
          nextNeed = 'AI Model Evaluation & Data Annotation'
        } else if (serviceParam.includes('gov') || serviceParam.includes('tender') || serviceParam.includes('institution') || serviceParam.includes('grant')) {
          nextNeed = 'Government & Institutional Digitization'
        } else if (serviceParam.includes('train') || serviceParam.includes('intern') || serviceParam.includes('research') || serviceParam.includes('fellow')) {
          nextNeed = 'Training, Fellowships & Applied R&D Collaboration'
        } else if (serviceParam.includes('vendor') || serviceParam.includes('partner') || serviceParam.includes('subcontract')) {
          nextNeed = 'Vendor Subcontracting & Systems Integration'
        } else if (serviceParam.includes('ai') || serviceParam.includes('agent') || serviceParam.includes('automation')) {
          nextNeed = 'AI Systems, RAG & Autonomous Agents'
        } else if (serviceParam.includes('legacy') || serviceParam.includes('upgrade') || serviceParam.includes('moderniz') || serviceParam.includes('cloud')) {
          nextNeed = 'Cloud Architecture & Legacy Modernization'
        } else if (serviceParam.includes('dhruva') || serviceParam.includes('school')) {
          nextNeed = 'DhruvaOS School Operating System Pilot'
        } else {
          nextNeed = 'Custom Software & ERP Development'
        }
      }

      if (subjectParam || inquiryParam) {
        const subLower = (subjectParam || inquiryParam || '').toLowerCase()
        if (subLower.includes('partner') || subLower.includes('subcontract') || subLower.includes('vendor')) {
          nextNeed = 'Vendor Subcontracting & Systems Integration'
        } else if (subLower.includes('contract') || subLower.includes('pod') || subLower.includes('dedicated') || subLower.includes('staff') || subLower.includes('recruit')) {
          nextNeed = 'IT Recruitment, Contract Developers & Pods'
        } else if (subLower.includes('evaluation') || subLower.includes('annotation') || subLower.includes('data')) {
          nextNeed = 'AI Model Evaluation & Data Annotation'
        } else if (subLower.includes('gov') || subLower.includes('gem') || subLower.includes('tender') || subLower.includes('institution')) {
          nextNeed = 'Government & Institutional Digitization'
        } else if (subLower.includes('train') || subLower.includes('intern') || subLower.includes('research') || subLower.includes('fellow')) {
          nextNeed = 'Training, Fellowships & Applied R&D Collaboration'
        } else if (subLower.includes('dhruva')) {
          nextNeed = 'DhruvaOS School Operating System Pilot'
        }
        if (!nextMessage && subjectParam) {
          nextMessage = `Inquiry regarding ${subjectParam}.`
        }
      }

      return {
        ...prev,
        need: nextNeed || prev.need,
        message: nextMessage || prev.message,
      }
    })
  }, [searchParams, isDhruvaParam])

  const focusFirstInput = useCallback(() => {
    setTimeout(() => {
      const input = formContainerRef.current?.querySelector<HTMLInputElement | HTMLTextAreaElement>(
        'input:not([type=hidden]):not([disabled]), textarea:not([disabled])'
      )
      input?.focus({ preventScroll: true })
    }, 150)
  }, [])

  // Auto-scroll to success message when submitted
  useEffect(() => {
    if (success && successCardRef.current) {
      const timer = setTimeout(() => {
        const headerOffset = 110
        const elementPosition = successCardRef.current?.getBoundingClientRect().top ?? 0
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset

        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: 'smooth',
        })
        successCardRef.current?.focus({ preventScroll: true })
      }, 60)
      return () => clearTimeout(timer)
    }
  }, [success])

  // Auto-scroll to error banner or first invalid field
  useEffect(() => {
    if (error) {
      if (errorBannerRef.current) {
        errorBannerRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      }
    }
  }, [error])

  const handleFieldChange = (field: string, value: string) => {
    setFormDataState((prev) => ({ ...prev, [field]: value }))

    // Real-time error removal: clear error as soon as user enters valid input
    if (fieldErrors[field]) {
      let isFieldNowValid = false

      if (field === 'email') {
        isFieldNowValid = isValidEmail(value)
      } else if (field === 'phone') {
        isFieldNowValid = mode === 'dhruvaos' ? isValidPhone(value) : !value.trim() || isValidPhone(value)
      } else {
        isFieldNowValid = value.trim().length > 0
      }

      if (isFieldNowValid) {
        setFieldErrors((prev) => {
          const next = { ...prev }
          delete next[field]
          if (Object.keys(next).length === 0) {
            setError(null)
          }
          return next
        })
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)

    if (isSpamSubmission(honeypot, mountedAtRef.current)) {
      setError('Please take a moment to review your inquiry details before submitting.')
      return
    }

    const validationResult = validateContactForm({
      mode,
      name: formDataState.name,
      email: formDataState.email,
      phone: formDataState.phone,
      company: formDataState.company,
      need: formDataState.need,
      message: formDataState.message,
      institutionName: formDataState.institutionName,
      role: formDataState.role,
      institutionType: formDataState.institutionType,
      city: formDataState.city,
    })

    if (!validationResult.isValid) {
      setFieldErrors(validationResult.errors)
      const firstErrorField = Object.keys(validationResult.errors)[0]
      setError('Please review and fill the mandatory fields highlighted below.')
      
      // Auto-focus first invalid input
      const invalidElement = formRef.current?.querySelector<HTMLElement>(`[name="${firstErrorField}"]`)
      if (invalidElement) {
        invalidElement.focus({ preventScroll: false })
        invalidElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
      return
    }

    setSubmitting(true)
    setFieldErrors({})

    let payload: Record<string, string> = {}

    if (mode === 'dhruvaos') {
      payload = {
        type: 'dhruvaos',
        name: formDataState.name.trim(),
        email: formDataState.email.trim(),
        phone: formDataState.phone.trim(),
        institutionName: formDataState.institutionName.trim(),
        role: formDataState.role.trim() || 'Institution Leader',
        institutionType: formDataState.institutionType.trim() || 'K-12 School',
        city: formDataState.city.trim() || 'Not specified',
        message: formDataState.message.trim(),
      }
    } else {
      payload = {
        type: 'general',
        name: formDataState.name.trim(),
        email: formDataState.email.trim(),
        company: formDataState.company.trim() || 'Not provided',
        phone: formDataState.phone.trim() || 'Not provided',
        service: formDataState.need.trim(),
        message: formDataState.message.trim(),
      }
    }

    try {
      await submitLeadForm(payload)
      setSuccess(true)
    } catch (err: any) {
      console.error(err)
      setError(err?.message || 'Failed to submit via form. Please email us directly at contact@neelstack.com.')
    } finally {
      setSubmitting(false)
    }
  }

  const getInputClass = (fieldName: string) => {
    const hasError = !!fieldErrors[fieldName]
    return `w-full rounded-xl border ${
      hasError
        ? 'border-red-500/80 bg-red-500/[0.04] focus:ring-red-500/30 focus:border-red-500'
        : 'border-border bg-card/90 focus:border-primary focus:ring-primary/30 [&:not(:placeholder-shown)]:border-primary/40'
    } backdrop-blur-sm px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:bg-card shadow-sm hover:border-primary/30`
  }

  const getSelectClass = (fieldName: string) => {
    const hasError = !!fieldErrors[fieldName]
    return `w-full appearance-none rounded-xl border ${
      hasError
        ? 'border-red-500/80 bg-red-500/[0.04] focus:ring-red-500/30 focus:border-red-500'
        : 'border-border bg-card/90 focus:border-primary focus:ring-primary/30'
    } backdrop-blur-sm px-4 py-2.5 text-sm text-foreground transition-all duration-200 focus:outline-none focus:ring-2 focus:bg-card cursor-pointer shadow-sm font-medium hover:border-primary/30`
  }

  if (success) {
    return (
      <div
        ref={successCardRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center space-y-4 shadow-xl backdrop-blur-md outline-none animate-in fade-in zoom-in-95 duration-300"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-500/30">
          <CheckCircle2 className="h-7 w-7 text-emerald-400" />
        </div>
        <h3 className="font-heading text-xl font-bold text-foreground">
          {mode === 'dhruvaos' ? 'DhruvaOS Pilot Application Received!' : 'Message Received!'}
        </h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
          {mode === 'dhruvaos'
            ? 'Thank you for applying. Our institutional solutions engineering team will review your campus details and reach out within 1 business day with architecture details and pilot onboarding steps.'
            : 'Thank you for reaching out. We have logged your inquiry and our team will review the details and get back to you within 1 business day.'}
        </p>
        <div className="pt-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setSuccess(false)
              focusFirstInput()
            }}
          >
            {mode === 'dhruvaos' ? 'Submit another application' : 'Send another message'}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={formContainerRef}
      id="contact-form"
      className="scroll-mt-28 relative overflow-hidden rounded-3xl border border-border bg-card dark:bg-[#0b1329] p-6 sm:p-8 md:p-10 shadow-xl transition-all duration-300"
    >
      {/* Decorative top ambient indicator */}
      <div
        className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${
          mode === 'dhruvaos'
            ? 'from-emerald-500 via-teal-400 to-cyan-500'
            : 'from-blue-600 via-violet-500 to-cyan-400'
        }`}
      />

      {/* Inquiry Type Mode Switcher Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-6 p-1 rounded-2xl bg-muted/50 border border-border/80 w-fit">
        <button
          type="button"
          onClick={() => {
            setMode('general')
            setError(null)
            focusFirstInput()
          }}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            mode === 'general'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
          }`}
        >
          <Building2 className="h-3.5 w-3.5" />
          <span>General Software &amp; AI</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setMode('dhruvaos')
            setError(null)
            focusFirstInput()
          }}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            mode === 'dhruvaos'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
          }`}
        >
          <School className="h-3.5 w-3.5" />
          <span>✦ DhruvaOS School Onboarding</span>
        </button>
      </div>

      {/* Dynamic Header Section */}
      {mode === 'dhruvaos' ? (
        <div className="space-y-2 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-semibold">
            <Sparkles className="h-3 w-3" />
            <span>School Operating System &middot; Pilot Program</span>
          </div>
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
            Apply for DhruvaOS Pilot Program &amp; Demo
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Direct onboarding for schools, colleges &amp; educational trusts. Secure early-adopter pilot pricing and dedicated migration support.
          </p>
        </div>
      ) : (
        <div className="space-y-1 mb-6">
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
            Send Us a Message
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Tell us about your project or technical challenge. We respond within 1 business day.
          </p>
        </div>
      )}

      <form
        ref={formRef}
        className="space-y-5"
        aria-label="Inquiry form"
        onSubmit={handleSubmit}
        noValidate
      >
        {mode === 'dhruvaos' ? (
          /* ──────── DhruvaOS School-Specific Form Fields ──────── */
          <>
            {/* Row 1: Contact Name & Role */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">
                  Your Full Name <span aria-hidden="true" className="text-red-500 font-bold">*</span>
                </label>
                <input
                  ref={firstInputRef}
                  id="name"
                  name="name"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={!!fieldErrors.name}
                  value={formDataState.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  autoComplete="name"
                  placeholder="e.g. Dr. Rajesh Sharma"
                  className={getInputClass('name')}
                />
                {fieldErrors.name && (
                  <p className="text-xs text-red-500 font-medium flex items-center gap-1.5 mt-1.5 animate-in fade-in duration-200">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{fieldErrors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="role" className="block text-sm font-medium text-foreground mb-1.5">
                  Your Role / Designation <span aria-hidden="true" className="text-red-500 font-bold">*</span>
                </label>
                <select
                  id="role"
                  name="role"
                  required
                  aria-required="true"
                  value={formDataState.role}
                  onChange={(e) => handleFieldChange('role', e.target.value)}
                  className={getSelectClass('role')}
                >
                  {DHRUVA_ROLES.map((role) => (
                    <option key={role} value={role} className="bg-card text-foreground py-2">
                      {role}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 2: Institution Name & Affiliation */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="institutionName" className="block text-sm font-medium text-foreground mb-1.5">
                  School / College / Institution Name <span aria-hidden="true" className="text-red-500 font-bold">*</span>
                </label>
                <input
                  id="institutionName"
                  name="institutionName"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={!!fieldErrors.institutionName}
                  value={formDataState.institutionName}
                  onChange={(e) => handleFieldChange('institutionName', e.target.value)}
                  placeholder="e.g. St. Xavier's Senior Secondary School"
                  className={getInputClass('institutionName')}
                />
                {fieldErrors.institutionName && (
                  <p className="text-xs text-red-500 font-medium flex items-center gap-1.5 mt-1.5 animate-in fade-in duration-200">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{fieldErrors.institutionName}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="institutionType" className="block text-sm font-medium text-foreground mb-1.5">
                  Institution Type / Affiliation <span aria-hidden="true" className="text-red-500 font-bold">*</span>
                </label>
                <select
                  id="institutionType"
                  name="institutionType"
                  required
                  aria-required="true"
                  value={formDataState.institutionType}
                  onChange={(e) => handleFieldChange('institutionType', e.target.value)}
                  className={getSelectClass('institutionType')}
                >
                  {DHRUVA_INSTITUTION_TYPES.map((type) => (
                    <option key={type} value={type} className="bg-card text-foreground py-2">
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 3: Official Email & Phone/WhatsApp */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
                  Official / Work Email <span aria-hidden="true" className="text-red-500 font-bold">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  aria-required="true"
                  aria-invalid={!!fieldErrors.email}
                  value={formDataState.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  autoComplete="email"
                  placeholder="e.g. principal@school.edu.in"
                  className={getInputClass('email')}
                />
                {fieldErrors.email && (
                  <p className="text-xs text-red-500 font-medium flex items-center gap-1.5 mt-1.5 animate-in fade-in duration-200">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{fieldErrors.email}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">
                  Phone / WhatsApp <span aria-hidden="true" className="text-red-500 font-bold">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  aria-required="true"
                  aria-invalid={!!fieldErrors.phone}
                  value={formDataState.phone}
                  onChange={(e) => handleFieldChange('phone', e.target.value)}
                  autoComplete="tel"
                  placeholder="e.g. +91 98765 43210"
                  className={getInputClass('phone')}
                />
                {fieldErrors.phone && (
                  <p className="text-xs text-red-500 font-medium flex items-center gap-1.5 mt-1.5 animate-in fade-in duration-200">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{fieldErrors.phone}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Row 4: Campus Location / City */}
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-foreground mb-1.5">
                Campus City &amp; State / Location <span aria-hidden="true" className="text-red-500 font-bold">*</span>
              </label>
              <input
                id="city"
                name="city"
                type="text"
                required
                aria-required="true"
                aria-invalid={!!fieldErrors.city}
                value={formDataState.city}
                onChange={(e) => handleFieldChange('city', e.target.value)}
                placeholder="e.g. Lucknow, UP / New Delhi NCR"
                className={getInputClass('city')}
              />
              {fieldErrors.city && (
                <p className="text-xs text-red-500 font-medium flex items-center gap-1.5 mt-1.5 animate-in fade-in duration-200">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{fieldErrors.city}</span>
                </p>
              )}
            </div>

            {/* Row 5: Software Setup & Migration Requirements */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">
                Current Setup, Software &amp; Migration Requirements <span aria-hidden="true" className="text-red-500 font-bold">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                aria-required="true"
                aria-invalid={!!fieldErrors.message}
                value={formDataState.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                rows={4}
                placeholder="Tell us about your campus, existing software in use (e.g., Excel / legacy desktop software), migration needs, or specific questions..."
                className={`${getInputClass('message')} resize-none`}
              />
              {fieldErrors.message && (
                <p className="text-xs text-red-500 font-medium flex items-center gap-1.5 mt-1.5 animate-in fade-in duration-200">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{fieldErrors.message}</span>
                </p>
              )}
            </div>
          </>
        ) : (
          /* ──────── General B2B Software Inquiry Fields ──────── */
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">
                  Name <span aria-hidden="true" className="text-red-500 font-bold">*</span>
                </label>
                <input
                  ref={firstInputRef}
                  id="name"
                  name="name"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={!!fieldErrors.name}
                  value={formDataState.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  autoComplete="name"
                  placeholder="e.g. Rajesh Kumar"
                  className={getInputClass('name')}
                />
                {fieldErrors.name && (
                  <p className="text-xs text-red-500 font-medium flex items-center gap-1.5 mt-1.5 animate-in fade-in duration-200">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{fieldErrors.name}</span>
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-foreground mb-1.5">
                  Company / Organization
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  aria-invalid={!!fieldErrors.company}
                  value={formDataState.company}
                  onChange={(e) => handleFieldChange('company', e.target.value)}
                  autoComplete="organization"
                  placeholder="e.g. Acme Tech"
                  className={getInputClass('company')}
                />
                {fieldErrors.company && (
                  <p className="text-xs text-red-500 font-medium flex items-center gap-1.5 mt-1.5 animate-in fade-in duration-200">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{fieldErrors.company}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
                  Work Email <span aria-hidden="true" className="text-red-500 font-bold">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  aria-required="true"
                  aria-invalid={!!fieldErrors.email}
                  value={formDataState.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  autoComplete="email"
                  placeholder="e.g. name@company.com"
                  className={getInputClass('email')}
                />
                {fieldErrors.email && (
                  <p className="text-xs text-red-500 font-medium flex items-center gap-1.5 mt-1.5 animate-in fade-in duration-200">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{fieldErrors.email}</span>
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">
                  Phone Number <span className="text-xs text-muted-foreground font-normal">(optional)</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  aria-invalid={!!fieldErrors.phone}
                  value={formDataState.phone}
                  onChange={(e) => handleFieldChange('phone', e.target.value)}
                  autoComplete="tel"
                  placeholder="e.g. +91 98765 43210"
                  className={getInputClass('phone')}
                />
                {fieldErrors.phone && (
                  <p className="text-xs text-red-500 font-medium flex items-center gap-1.5 mt-1.5 animate-in fade-in duration-200">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{fieldErrors.phone}</span>
                  </p>
                )}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-semibold text-foreground">
                  What Would You Like to Discuss / Enable? <span aria-hidden="true" className="text-red-500 font-bold">*</span>
                </label>
                <span className="text-[11px] text-muted-foreground font-medium hidden sm:inline-block">Select primary area of interest</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {WHAT_DO_YOU_NEED_OPTIONS.map((opt) => {
                  const isSelected = formDataState.need === opt
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleFieldChange('need', opt)}
                      className={`group flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                        isSelected
                          ? 'border-primary bg-primary/10 text-primary shadow-sm ring-1.5 ring-primary/40 font-bold'
                          : 'border-border/80 bg-card/90 text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-muted/60'
                      }`}
                    >
                      <div className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-md border text-[10px] transition-all ${
                        isSelected
                          ? 'border-primary bg-primary text-primary-foreground font-bold'
                          : 'border-muted-foreground/40 bg-transparent group-hover:border-primary/60'
                      }`}>
                        {isSelected && <CheckCircle2 className="h-3.5 w-3.5" />}
                      </div>
                      <span className="leading-snug">{opt}</span>
                    </button>
                  )
                })}
              </div>

              {fieldErrors.need && (
                <p className="text-xs text-red-500 font-medium flex items-center gap-1.5 mt-2 animate-in fade-in duration-200">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{fieldErrors.need}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">
                Message <span aria-hidden="true" className="text-red-500 font-bold">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                aria-required="true"
                aria-invalid={!!fieldErrors.message}
                value={formDataState.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                rows={4}
                placeholder="Tell us about your requirements, project scope, ideas, or questions..."
                className={`${getInputClass('message')} resize-none`}
              />
              {fieldErrors.message && (
                <p className="text-xs text-red-500 font-medium flex items-center gap-1.5 mt-1.5 animate-in fade-in duration-200">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{fieldErrors.message}</span>
                </p>
              )}
            </div>
          </>
        )}

        <BotHoneypotField value={honeypot} onChange={setHoneypot} id="contact-company-website" />

        {/* Response SLA Callout Banner */}
        <div className="flex items-center gap-3 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-xs sm:text-sm text-foreground font-medium">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            {mode === 'dhruvaos'
              ? 'Institutional pilot applications receive priority response within 1 business day.'
              : 'We respond to all verified inquiries within 1 business day.'}
          </span>
        </div>

        {/* Validation Error Banner directly above Submit button */}
        {error && (
          <div
            ref={errorBannerRef}
            tabIndex={-1}
            role="alert"
            className="rounded-xl border border-destructive/30 bg-destructive/10 p-3.5 flex items-center gap-3 text-destructive animate-in fade-in slide-in-from-bottom-2 outline-none"
          >
            <AlertCircle className="h-4.5 w-4.5 shrink-0" />
            <p className="text-xs font-semibold leading-normal">{error}</p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center pt-2">
          <Button
            type="submit"
            variant="3d-yellow"
            size="lg"
            className="w-full sm:w-auto min-w-[260px] h-12 px-8 rounded-xl text-sm sm:text-base font-extrabold shadow-md flex items-center justify-center"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Submitting Application...
              </>
            ) : mode === 'dhruvaos' ? (
              'Submit DhruvaOS Pilot Application'
            ) : (
              'Talk to NeelStack'
            )}
          </Button>
        </div>

        <p className="text-[11px] text-muted-foreground text-center mt-3 leading-relaxed">
          By submitting this form, you consent to our processing of your details according to our{' '}
          <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>.
        </p>

        <p className="text-xs text-muted-foreground text-center mt-3">
          Prefer email directly? <CopyEmailButton />.
        </p>
      </form>
    </div>
  )
}

export function ContactForm() {
  return (
    <Suspense fallback={<div className="h-96 rounded-3xl border border-border bg-card/50 animate-pulse" />}>
      <ContactFormInner />
    </Suspense>
  )
}
