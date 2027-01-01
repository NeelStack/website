import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Gift,
  Mail,
  MessageCircle,
  MonitorSmartphone,
  Rocket,
  Sparkles,
  X,
} from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { DhruvaOSLaunchVideo } from '@/components/sections/dhruvaos-launch-video'
import {
  DHRUVAOS_BEFORE_AFTER,
  DHRUVAOS_BUSINESS_TYPES,
  DHRUVAOS_CONTACT_HREF,
  DHRUVAOS_LAUNCH,
  dhruvaosWhatsAppHref,
  formatInr,
} from '@/constants/dhruvaos-launch'
import { SITE_CONFIG } from '@/constants/site'
import { cn } from '@/lib/utils'

const WHATSAPP_MESSAGE = 'Hello NeelStack, I want to start the DhruvaOS 60-day free trial.'

/* ─── Small shared pieces ─────────────────────────────────────────────────── */

export function DhruvaOSLaunchBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-cyan-200',
        className,
      )}
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
      </span>
      Now launching · January 2027
    </span>
  )
}

function CinematicBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(79,70,229,0.35),transparent_65%)]" />
      <div className="absolute -bottom-48 -left-32 h-[480px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.16),transparent_65%)]" />
      <div className="absolute -bottom-40 right-0 h-[420px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.2),transparent_65%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
    </div>
  )
}

/* ─── Hero: film, offer and the two ways to start ────────────────────────── */

export function DhruvaOSLaunchHero({ headingLevel = 'h1' }: { headingLevel?: 'h1' | 'h2' }) {
  const Heading = headingLevel
  const whatsapp = dhruvaosWhatsAppHref(WHATSAPP_MESSAGE)
  const [business, school] = DHRUVAOS_LAUNCH.plans

  return (
    <section className="relative isolate overflow-hidden bg-[#05060f] text-white" aria-labelledby="dhruvaos-launch-heading">
      <CinematicBackdrop />
      <Container className="relative z-10 grid grid-cols-1 items-center gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="space-y-7 text-center lg:col-span-7 lg:text-left">
          <DhruvaOSLaunchBadge />

          <div className="space-y-4">
            <Heading
              id="dhruvaos-launch-heading"
              className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            >
              DhruvaOS.{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-indigo-300 to-fuchsia-300 bg-clip-text text-transparent">
                Your whole business in one app.
              </span>
            </Heading>
            <p className="mx-auto max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg lg:mx-0">
              Schools, coaching centres, shops, restaurants, clinics and more run their daily work in DhruvaOS: admissions and
              fees, billing and stock, GST and Tally files, a website and a shop, on phone and computer.
            </p>
          </div>

          <div className="mx-auto flex max-w-xl flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-left backdrop-blur-md sm:flex-row sm:items-center sm:gap-5 lg:mx-0">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-orange-500 text-slate-950">
                <Gift className="h-5 w-5" />
              </span>
              <div>
                <p className="font-heading text-lg font-bold leading-tight">{DHRUVAOS_LAUNCH.trialDays} days free</p>
                <p className="text-xs text-slate-400">No card needed to start</p>
              </div>
            </div>
            <div className="hidden h-10 w-px bg-white/10 sm:block" />
            <p className="text-sm leading-snug text-slate-300">
              Then first year from <strong className="text-white">{formatInr(business.launchMonthly)}/month</strong> for shops and{' '}
              <strong className="text-white">{formatInr(school.launchMonthly)}/month</strong> for schools, if you join by{' '}
              {DHRUVAOS_LAUNCH.offerUntil}.
            </p>
          </div>

          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
            <Button asChild variant="3d-yellow" size="xl">
              <Link href={DHRUVAOS_CONTACT_HREF}>
                Start free trial <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            {whatsapp ? (
              <Button asChild variant="3d-emerald" size="xl">
                <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5" /> WhatsApp us
                </a>
              </Button>
            ) : (
              <Button asChild variant="outline" size="xl" className="border-white/25 bg-white/5 text-white hover:bg-white/10 hover:text-white">
                <Link href="#dhruvaos-offer">See launch prices</Link>
              </Button>
            )}
          </div>

          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-slate-400 lg:justify-start">
            <li className="flex items-center gap-1.5">
              <CalendarCheck className="h-3.5 w-3.5 text-cyan-300" /> Onboarding starts the week of 4 January
            </li>
            <li className="flex items-center gap-1.5">
              <MonitorSmartphone className="h-3.5 w-3.5 text-cyan-300" /> Phone and computer
            </li>
            <li className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" /> AI built in
            </li>
          </ul>
        </div>

        <div className="lg:col-span-5">
          <DhruvaOSLaunchVideo />
        </div>
      </Container>
    </section>
  )
}

/* ─── Launch prices ──────────────────────────────────────────────────────── */

export function DhruvaOSOfferPlans() {
  return (
    <section id="dhruvaos-offer" className="relative py-14 sm:py-20 scroll-mt-24" aria-labelledby="dhruvaos-offer-heading">
      <Container size="lg" className="space-y-10">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-primary">Launch offer</p>
          <h2 id="dhruvaos-offer-heading" className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Start free for {DHRUVAOS_LAUNCH.trialDays} days. Keep the launch price for a year.
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Every business starts with {DHRUVAOS_LAUNCH.trialDays} days of the full Standard plan, with no card. Join by{' '}
            {DHRUVAOS_LAUNCH.offerUntil} and your first year costs less than half the usual price.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {DHRUVAOS_LAUNCH.plans.map((plan, index) => (
            <article
              key={plan.id}
              className={cn(
                'relative flex flex-col gap-5 rounded-3xl border-2 bg-card p-6 sm:p-8',
                index === 1
                  ? 'border-indigo-500/60 shadow-[0_20px_60px_-25px_rgba(79,70,229,0.55)]'
                  : 'border-border shadow-sm',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-heading text-xl font-bold text-foreground">{plan.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{plan.who}</p>
                </div>
                <span className="shrink-0 rounded-full bg-amber-400/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                  Launch price
                </span>
              </div>

              <div>
                <div className="flex items-end gap-2">
                  <span className="font-heading text-5xl font-extrabold tracking-tight text-foreground">
                    {formatInr(plan.launchMonthly)}
                  </span>
                  <span className="pb-1.5 text-sm text-muted-foreground">/month</span>
                  <span className="pb-1.5 text-sm text-muted-foreground line-through">{formatInr(plan.regularMonthly)}</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {formatInr(plan.launchYearly)} for the first year, paid at once, {DHRUVAOS_LAUNCH.gst}.
                </p>
              </div>

              <ul className="space-y-2.5 text-sm">
                <li className="flex gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span className="text-foreground">{DHRUVAOS_LAUNCH.trialDays} days free first, no card</span>
                </li>
                <li className="flex gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span className="text-foreground">Website, online shop or booking page included</span>
                </li>
                <li className="flex gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span className="text-foreground">AI assistant with monthly credits</span>
                </li>
                <li className="flex gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span className="text-foreground">{plan.storage}, staff logins with their own rights</span>
                </li>
                <li className="flex gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span className="text-foreground">Help moving your data in, from lists or another program</span>
                </li>
              </ul>

              <div className="mt-auto pt-2">
                <Button asChild variant={index === 1 ? '3d-brand' : '3d-secondary'} size="lg" className="w-full">
                  <Link href={DHRUVAOS_CONTACT_HREF}>
                    Start {DHRUVAOS_LAUNCH.trialDays}-day free trial <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground">
          The launch price is for businesses that join by {DHRUVAOS_LAUNCH.offerUntil}. After the first year, the usual yearly price
          applies. Several schools, many branches or a large company: we agree limits and price with you.
        </p>
      </Container>
    </section>
  )
}

/* ─── Business types with real screens ───────────────────────────────────── */

export function DhruvaOSBusinessTypes() {
  return (
    <section className="border-y border-border/60 bg-muted/20 py-14 sm:py-20" aria-labelledby="dhruvaos-types-heading">
      <Container className="space-y-10">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-primary">One app, many businesses</p>
          <h2 id="dhruvaos-types-heading" className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Made for the way your business works
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Each business type gets its own menu, words and first steps. These are real DhruvaOS screens with sample data.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DHRUVAOS_BUSINESS_TYPES.map((type) => (
            <article
              key={type.id}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[3/2] overflow-hidden border-b border-border bg-muted">
                <Image
                  src={type.image}
                  alt={type.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-left-top transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="space-y-3 p-5">
                <h3 className="font-heading text-lg font-bold text-foreground">{type.name}</h3>
                <ul className="space-y-1.5">
                  {type.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Also for gyms and yoga centres, medicine companies, and service companies such as IT firms and agencies.
        </p>
      </Container>
    </section>
  )
}

/* ─── Before and after ───────────────────────────────────────────────────── */

export function DhruvaOSBeforeAfter() {
  return (
    <section className="relative isolate overflow-hidden bg-[#05060f] py-14 text-white sm:py-20" aria-labelledby="dhruvaos-change-heading">
      <CinematicBackdrop />
      <Container size="md" className="relative z-10 space-y-10">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">Before and after</p>
          <h2 id="dhruvaos-change-heading" className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            What changes on day one
          </h2>
        </div>

        <div className="space-y-3">
          {DHRUVAOS_BEFORE_AFTER.map((row) => (
            <div key={row.before} className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
              <div className="flex items-center gap-3 rounded-xl border border-rose-400/25 bg-rose-500/[0.07] px-4 py-3.5">
                <X className="h-4 w-4 shrink-0 text-rose-300" />
                <span className="text-sm text-slate-300 line-through decoration-rose-300/60">{row.before}</span>
              </div>
              <ArrowRight className="mx-auto hidden h-5 w-5 text-cyan-300 sm:block" aria-hidden="true" />
              <div className="flex items-center gap-3 rounded-xl border border-indigo-400/40 bg-gradient-to-r from-indigo-500/25 to-violet-500/20 px-4 py-3.5">
                <Check className="h-4 w-4 shrink-0 text-emerald-300" />
                <span className="text-sm font-semibold text-white">{row.after}</span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ─── How onboarding works ───────────────────────────────────────────────── */

const ONBOARDING_STEPS = [
  {
    title: 'Tell us about your business',
    body: 'Fill the short form or write to us. We call you back within one working day.',
    icon: Mail,
  },
  {
    title: 'We set it up with you',
    body: 'We create your business, bring in your lists of students, products or customers, and show your staff around.',
    icon: Rocket,
  },
  {
    title: `Use it free for ${DHRUVAOS_LAUNCH.trialDays} days`,
    body: `Run your real daily work. Pay only if you want to keep it, at the launch price if you joined by ${DHRUVAOS_LAUNCH.offerUntil}.`,
    icon: Gift,
  },
] as const

export function DhruvaOSOnboardingSteps() {
  return (
    <section className="py-14 sm:py-20" aria-labelledby="dhruvaos-steps-heading">
      <Container size="lg" className="space-y-10">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-primary">Getting started</p>
          <h2 id="dhruvaos-steps-heading" className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Three steps to start
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">{DHRUVAOS_LAUNCH.onboarding}</p>
        </div>
        <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {ONBOARDING_STEPS.map((step, index) => {
            const Icon = step.icon
            return (
              <li key={step.title} className="relative rounded-2xl border border-border bg-card p-6 shadow-sm">
                <span className="font-mono text-xs font-bold text-muted-foreground">0{index + 1}</span>
                <span className="mt-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-foreground">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}

/* ─── Final call to action ───────────────────────────────────────────────── */

export function DhruvaOSLaunchCta() {
  const whatsapp = dhruvaosWhatsAppHref(WHATSAPP_MESSAGE)
  return (
    <section className="relative isolate overflow-hidden bg-[#05060f] py-16 text-white sm:py-20" aria-labelledby="dhruvaos-cta-heading">
      <CinematicBackdrop />
      <Container size="md" className="relative z-10 space-y-6 text-center">
        <DhruvaOSLaunchBadge />
        <h2 id="dhruvaos-cta-heading" className="font-heading text-3xl font-bold tracking-tight sm:text-5xl">
          Book your onboarding slot
        </h2>
        <p className="mx-auto max-w-xl text-base text-slate-300">
          {DHRUVAOS_LAUNCH.onboarding} {DHRUVAOS_LAUNCH.trialDays} days free, no card, and the launch price until{' '}
          {DHRUVAOS_LAUNCH.offerUntil}.
        </p>
        <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Button asChild variant="3d-yellow" size="xl">
            <Link href={DHRUVAOS_CONTACT_HREF}>
              Start free trial <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
          {whatsapp ? (
            <Button asChild variant="3d-emerald" size="xl">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5" /> WhatsApp us
              </a>
            </Button>
          ) : null}
        </div>
        <p className="text-sm text-slate-400">
          Or write to{' '}
          <a href={`mailto:${SITE_CONFIG.email.sales}?subject=DhruvaOS%20free%20trial`} className="font-semibold text-cyan-300 hover:underline">
            {SITE_CONFIG.email.sales}
          </a>
        </p>
      </Container>
    </section>
  )
}
