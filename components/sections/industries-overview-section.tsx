import Link from 'next/link'
import {
  ArrowRight,
  GraduationCap,
  HeartPulse,
  Laptop,
  Building2,
  Rocket,
  ShoppingBag,
} from 'lucide-react'
import { Container } from '@/components/ui/container'

const INDUSTRIES = [
  {
    id: 'education',
    title: 'Education & EdTech',
    badge: 'Home of DhruvaOS',
    description:
      'School ERPs, student information systems, admissions pipelines, automated fee reconciliation, attendance tracking, and campus analytics.',
    icon: GraduationCap,
    accent: 'text-violet-500 dark:text-violet-400',
    iconBg: 'bg-violet-500/10 border-violet-500/30 text-violet-500 dark:text-violet-400',
    borderHover: 'hover:border-violet-500/50',
    ctaText: 'Explore DhruvaOS Platform',
    href: '/products/dhruvaos',
    isFlagship: true,
  },
  {
    id: 'healthcare',
    title: 'Healthcare & Life Sciences',
    badge: 'Privacy-First Workflows',
    description:
      'Patient portals, diagnostic lab workflows, appointment scheduling systems, and secure telemetry data management.',
    icon: HeartPulse,
    accent: 'text-rose-500 dark:text-rose-400',
    iconBg: 'bg-rose-500/10 border-rose-500/30 text-rose-500 dark:text-rose-400',
    borderHover: 'hover:border-rose-500/50',
    ctaText: 'Explore Healthcare Solutions',
    href: '/industries/healthcare',
    isFlagship: false,
  },
  {
    id: 'government',
    title: 'Government & Public Sector',
    badge: 'Grants, Tenders & Digital Gov',
    description:
      'Citizen information workflows, school & institutional digitization, AI innovation projects, GeM / portal architectures, and SI delivery subcontracting.',
    icon: Building2,
    accent: 'text-amber-500 dark:text-amber-400',
    iconBg: 'bg-amber-500/10 border-amber-500/30 text-amber-500 dark:text-amber-400',
    borderHover: 'hover:border-amber-500/50',
    ctaText: 'Explore Gov & Institutional Solutions',
    href: '/government-solutions',
    isFlagship: false,
  },
  {
    id: 'fashion-d2c',
    title: 'Fashion, Apparel & D2C',
    badge: 'Custom Storefronts',
    description:
      'High-speed Next.js retail experiences, interactive product discovery, custom commerce integrations, and scalable storefront architectures.',
    icon: Laptop,
    accent: 'text-blue-500 dark:text-cyan-400',
    iconBg: 'bg-blue-500/10 border-blue-500/30 text-blue-500 dark:text-cyan-400',
    borderHover: 'hover:border-cyan-500/50',
    ctaText: 'Explore Fashion & D2C',
    href: '/industries/fashion-d2c',
    isFlagship: false,
  },
  {
    id: 'retail',
    title: 'Retail & Digital Commerce',
    badge: 'POS & Inventory',
    description:
      'Point-of-sale billing workflows, multi-store stock analytics, supplier panels, and automated accounting integrations.',
    icon: ShoppingBag,
    accent: 'text-emerald-500 dark:text-emerald-400',
    iconBg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500 dark:text-emerald-400',
    borderHover: 'hover:border-emerald-500/50',
    ctaText: 'Explore Retail & Commerce',
    href: '/industries/retail',
    isFlagship: false,
  },
  {
    id: 'startups',
    title: 'Startups & Scaleups',
    badge: 'Rapid 0 → 1',
    description:
      'Full-stack MVP development, architectural blueprints, scalable cloud foundations, and investor-ready technical demos.',
    icon: Rocket,
    accent: 'text-indigo-500 dark:text-indigo-400',
    iconBg: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-500 dark:text-indigo-400',
    borderHover: 'hover:border-indigo-500/50',
    ctaText: 'Explore Startup Engineering',
    href: '/industries/startups',
    isFlagship: false,
  },
]

export function IndustriesOverviewSection() {
  return (
    <section id="industries" className="py-10 sm:py-14 md:py-16 lg:py-20 relative overflow-hidden bg-transparent border-t border-border/60">
      {/* Ambient background glow */}
      <div
        className="absolute top-1/2 right-10 w-96 h-96 rounded-full bg-blue-500/5 blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <Container className="space-y-8 sm:space-y-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-3.5 py-1 rounded-full border border-primary/25">
            Domain Expertise
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground tracking-tight text-balance">
            Industries We Engineer For
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Deep domain understanding combined with clean software engineering across high-impact business sectors.
          </p>
        </div>

        {/* 6 Balanced Domain Verticals Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {INDUSTRIES.map((industry) => {
            const Icon = industry.icon
            return (
              <div
                key={industry.id}
                className="group rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4 bg-card/70 dark:bg-[#0c1222]/70 hover:bg-card dark:hover:bg-[#0c1222] border border-border/70 hover:border-primary/40 backdrop-blur-sm transition-all duration-200 relative overflow-hidden shadow-xs hover:shadow-md h-full"
              >
                <div className="space-y-3.5 relative z-10">
                  {/* Top row: Icon + Domain Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary group-hover:scale-105 transition-transform shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="text-[11px] font-mono font-semibold text-muted-foreground bg-muted/40 dark:bg-white/[0.04] px-2.5 py-0.5 rounded border border-border/40">
                      {industry.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {industry.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {industry.description}
                  </p>
                </div>

                {/* Footer Action */}
                <div className="pt-3 border-t border-border/50 relative z-10">
                  <Link
                    href={industry.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:gap-2 transition-all"
                  >
                    {industry.ctaText} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
