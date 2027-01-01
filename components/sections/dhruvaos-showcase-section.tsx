import Link from 'next/link'
import {
  ArrowRight,
  GraduationCap,
  Users,
  IndianRupee,
  CalendarCheck,
  BookOpen,
  MessageSquare,
  Bot,
  BarChart3,
  Sparkles,
  Wrench,
  ExternalLink,
} from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { SectionBackdropImage } from '@/components/ui/section-backdrop-image'
import { DhruvaOSLaunchVideo } from '@/components/sections/dhruvaos-launch-video'
import { DHRUVAOS_CONTACT_HREF, DHRUVAOS_LAUNCH, formatInr } from '@/constants/dhruvaos-launch'

const DHRUVAOS_FEATURES = [
  { label: 'Schools & coaching', icon: Users },
  { label: 'Fees by UPI', icon: IndianRupee },
  { label: 'Attendance & timetable', icon: CalendarCheck },
  { label: 'Billing & stock', icon: BookOpen },
  { label: 'WhatsApp & email', icon: MessageSquare },
  { label: 'AI assistant', icon: Bot },
  { label: 'GST & Tally files', icon: BarChart3 },
]

export function DhruvaOSShowcaseSection() {
  return (
    <section
      id="products"
      className="py-10 sm:py-14 md:py-16 lg:py-20 relative overflow-hidden bg-surface/50 border-t border-border/60"
    >
      {/* Layered glass prism backdrop (homepage products showcase only) */}
      <SectionBackdropImage
        lightSrc="/images/backgrounds/products-neural-light.webp"
        darkSrc="/images/backgrounds/products-neural-dark.webp"
        maskClassName="[mask-image:linear-gradient(to_bottom,transparent_0%,black_18%,black_82%,transparent_100%)]"
        lightOpacityClass="opacity-70"
        darkOpacityClass="opacity-65"
        scrimClassName="bg-gradient-to-r from-background/60 via-transparent to-background/30"
        className="z-0"
      />

      {/* Ambient violet mesh glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[450px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 40%, rgba(139,92,246,0.12), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <Container className="space-y-8 sm:space-y-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-violet-500 dark:text-violet-400 uppercase tracking-widest bg-violet-500/10 px-3.5 py-1 rounded-full border border-violet-500/30">
            <Sparkles className="h-3.5 w-3.5" />
            Proprietary Software Platforms
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground tracking-tight text-balance">
            Built &amp; Engineered by NeelStack
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Our own products sit beside our client work: DhruvaOS, launching now for schools, coaching centres, shops and other businesses, and ToolVines, our free browser tools.
          </p>
        </div>

        {/* Flagship DhruvaOS Showcase Card */}
        <div className="max-w-6xl mx-auto rounded-3xl border-2 border-violet-500/30 bg-card/95 dark:bg-[#0a0718]/95 backdrop-blur-xl p-5 sm:p-8 md:p-10 lg:p-12 shadow-md dark:shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            {/* Left Column: Product Information */}
            <div className="lg:col-span-5 space-y-5 sm:space-y-6 relative z-10">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-500 dark:text-violet-400 uppercase tracking-widest bg-violet-500/10 px-3 py-1 rounded-full border border-violet-500/30">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Flagship Platform
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/25">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Launching now · {DHRUVAOS_LAUNCH.trialDays} days free
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-heading text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                  Meet DhruvaOS
                </h3>
                <p className="text-sm sm:text-base font-semibold text-violet-500 dark:text-violet-400">
                  One app for your whole business
                </p>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                Schools, coaching centres, shops, restaurants, clinics and more run their daily work in DhruvaOS: admissions and fees, billing and stock, GST and Tally files, a website and a shop. Start with {DHRUVAOS_LAUNCH.trialDays} days free, no card, then the first year from {formatInr(DHRUVAOS_LAUNCH.plans[0].launchMonthly)} a month if you join by {DHRUVAOS_LAUNCH.offerUntil}.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {DHRUVAOS_FEATURES.map((feature) => {
                  const Icon = feature.icon
                  return (
                    <span
                      key={feature.label}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/20 bg-violet-500/5 dark:bg-violet-500/10 px-2.5 py-1 text-xs font-semibold text-foreground hover:border-violet-500/40 transition-all cursor-default"
                    >
                      <Icon className="h-3 w-3 text-violet-500 dark:text-violet-400 shrink-0" />
                      {feature.label}
                    </span>
                  )
                })}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3">
                <Button
                  asChild
                  variant="3d-violet"
                  size="default"
                  className="h-11 px-6 font-bold rounded-xl shadow-lg"
                >
                  <Link href="/products/dhruvaos" className="gap-2 flex items-center justify-center">
                    See DhruvaOS and prices <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="3d-secondary"
                  size="default"
                  className="h-11 px-5 font-bold rounded-xl"
                >
                  <Link href={DHRUVAOS_CONTACT_HREF} className="gap-2 flex items-center justify-center">
                    Start free trial <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right Column: the launch film */}
            <div className="lg:col-span-7">
              <DhruvaOSLaunchVideo />
            </div>
          </div>
        </div>

        {/* Independent Product Family: ToolVines */}
        <div className="max-w-6xl mx-auto rounded-2xl border-2 border-emerald-500/30 bg-card/90 dark:bg-[#081512]/90 backdrop-blur-md p-5 sm:p-7 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-start sm:items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 shrink-0">
              <Wrench className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-heading text-lg font-bold text-foreground">
                  ToolVines — Digital Utility &amp; Developer Platform
                </h4>
                <span className="text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/25">
                  Live Product · Free Platform
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl">
                Our separate browser-native developer tools family executing PDF, code formatter, cryptography, and media utilities in local browser memory via Rust WebAssembly — with its own roadmap and zero remote document uploads.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 w-full md:w-auto justify-start md:justify-end">
            <Button asChild variant="3d-secondary" size="sm" className="rounded-xl font-bold">
              <Link href="/products/toolvines" className="flex items-center gap-1.5">
                Product Overview <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
            <a
              href="https://toolvines.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-xs font-bold text-emerald-700 dark:text-emerald-400 transition-all"
            >
              Visit toolvines.com <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
