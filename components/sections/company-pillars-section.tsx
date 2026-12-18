import Link from 'next/link'
import {
  ArrowRight,
  Bot,
  Briefcase,
  Building2,
  CheckCircle2,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react'
import { Container } from '@/components/ui/container'

const COMPANY_PILLARS = [
  {
    number: '01',
    title: 'Product Engineering & Platforms',
    productLabel: 'Flagship: DhruvaOS',
    status: 'Education ERP · In QA & Pilot Access',
    statusStyle:
      'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300',
    description:
      'Modular operating platforms and scalable institutional SaaS. EducationOS (School ERP) is our active MVP in QA verification — built to unify admissions, fee reconciliation, attendance, exams, and tenant AI workflows before future planned business verticals.',
    highlights: [
      'EducationOS (School ERP) currently in QA testing & pilot onboarding',
      'Shared PostgreSQL RLS multi-tenancy, identity & audit ledger core',
      'Future business verticals strictly reserved for modular roadmap stages',
    ],
    icon: GraduationCap,
    primaryHref: '/products/dhruvaos',
    primaryLabel: 'Explore DhruvaOS',
    secondaryHref: '/roadmap',
    secondaryLabel: 'Platform Roadmap',
  },
  {
    number: '02',
    title: 'Digital Products & Developer Tools',
    productLabel: 'Product: ToolVines',
    status: 'Live Product · toolvines.com',
    statusStyle:
      'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    description:
      'An independent browser-native productivity and developer tools family executing directly inside client browser memory via Rust WebAssembly — engineered with zero remote document storage.',
    highlights: [
      'Live browser utilities for PDF, code formatting, crypto & media workflows',
      '100% client-side in-browser execution with zero server file uploads',
      'Independent product roadmap, technical SEO funnel & user feedback loop',
    ],
    icon: Wrench,
    primaryHref: '/products/toolvines',
    primaryLabel: 'Explore ToolVines',
    secondaryHref: 'https://toolvines.com',
    secondaryLabel: 'Launch Live App',
    secondaryExternal: true,
  },
  {
    number: '03',
    title: 'Technology, AI & IT Talent Services',
    productLabel: 'Commercial Revenue Engine',
    status: 'Active Delivery · B2B & Enterprise',
    statusStyle:
      'border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300',
    description:
      'Client delivery and technical staffing that generate sustainable revenue and deepen real-world engineering expertise across custom software, AI agents, cloud modernization, AI data operations, and IT contract staffing.',
    highlights: [
      'Custom web/SaaS apps, LLM/RAG agents, APIs & AWS/cloud DevOps',
      'AI data annotation, multilingual Indian evaluation & RLHF QA pipelines',
      'IT contract developers, dedicated engineering pods & recruitment partners',
    ],
    icon: Code2,
    primaryHref: '/services',
    primaryLabel: 'Technology Services',
    secondaryHref: '/recruitment-staffing',
    secondaryLabel: 'IT Staffing & Pods',
  },
  {
    number: '04',
    title: 'Innovation, R&D & Capacity Building',
    productLabel: 'Grants, Institutions & Skills',
    status: 'Gorakhpur UP Hub · Active Programs',
    statusStyle:
      'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
    description:
      'Applied AI systems research, student engineering fellowships, institutional education digitization, and structured readiness for government technology procurement and startup innovation schemes.',
    highlights: [
      'Applied agentic AI R&D, MCP tooling & DPDP 2023 compliance engineering',
      'Industrial software/AI internships & faculty development programs (FDP)',
      'Dedicated Startup India / UP innovation & GeM / institutional proposals',
    ],
    icon: Building2,
    primaryHref: '/government-solutions',
    primaryLabel: 'Gov & Institutions',
    secondaryHref: '/research-innovation',
    secondaryLabel: 'Applied R&D',
  },
]

const SHARED_CAPABILITIES = [
  { label: 'AI & Agent Infra', icon: Bot },
  { label: 'Multi-Tenancy & RLS', icon: Layers },
  { label: 'AWS Cloud & Security', icon: ShieldCheck },
  { label: 'Identity & Governance', icon: Cpu },
  { label: 'Software & Data Systems', icon: Code2 },
  { label: 'Vetted IT Talent Network', icon: Users },
]

const BUYER_ROUTING = [
  {
    title: 'Start a Software or AI Project',
    desc: 'Custom platforms, RAG pipelines, web/mobile apps & cloud systems.',
    href: '/contact?service=custom-software#form',
    cta: 'Scope Your Build',
    icon: Code2,
  },
  {
    title: 'Hire IT Developers or AI Ops Teams',
    desc: 'Contract engineers, dedicated pods, recruitment partners & data QA.',
    href: '/recruitment-staffing',
    cta: 'Explore Staffing & Pods',
    icon: Briefcase,
  },
  {
    title: 'Join DhruvaOS Education Pilot',
    desc: 'Early access & QA evaluation for K-12 schools, colleges & trusts.',
    href: '/products/dhruvaos',
    cta: 'View EducationOS ERP',
    icon: GraduationCap,
  },
  {
    title: 'Partner on Gov, Grants & Research',
    desc: 'School digitization, SI subcontracting, internships & innovation grants.',
    href: '/government-solutions',
    cta: 'Institutional Pathways',
    icon: Building2,
  },
]

export function CompanyPillarsSection() {
  return (
    <section
      id="company-pillars"
      className="py-10 sm:py-14 md:py-16 relative overflow-hidden bg-transparent border-b border-border/60"
      aria-labelledby="company-pillars-heading"
    >
      <Container className="space-y-8 sm:space-y-10 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-3.5 py-1 rounded-full border border-primary/25">
            <Sparkles className="h-3.5 w-3.5" />
            Technology. Products. Intelligence.
          </span>
          <h2
            id="company-pillars-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-foreground tracking-tight text-balance"
          >
            One Integrated Company, Four Connected Pillars
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            NeelStack builds proprietary software platforms, delivers commercial AI and engineering services, supplies vetted IT talent, and drives applied R&amp;D — reinforcing one shared technical foundation.
          </p>
        </div>

        {/* 4 Connected Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 max-w-6xl mx-auto">
          {COMPANY_PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.number}
                className="rounded-2xl border-2 border-border/80 bg-card/85 dark:bg-[#0b1121]/85 backdrop-blur-sm p-6 sm:p-7 flex flex-col justify-between space-y-5 tactile-card-3d hover:border-primary/50"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary shrink-0">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">
                          Pillar {pillar.number} · {pillar.productLabel}
                        </span>
                        <h3 className="font-heading text-lg sm:text-xl font-bold text-foreground leading-snug">
                          {pillar.title}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full border ${pillar.statusStyle}`}
                    >
                      {pillar.status}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>

                  <ul className="space-y-1.5 pt-1">
                    {pillar.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-foreground/90 font-medium"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-border/50 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={pillar.primaryHref}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                  >
                    <span>{pillar.primaryLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  {pillar.secondaryExternal ? (
                    <a
                      href={pillar.secondaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <span>{pillar.secondaryLabel}</span>
                      <ArrowRight className="h-3 w-3" />
                    </a>
                  ) : (
                    <Link
                      href={pillar.secondaryHref}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <span>{pillar.secondaryLabel}</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Shared Core Capabilities Strip */}
        <div className="max-w-6xl mx-auto rounded-2xl border border-border/70 bg-muted/30 px-4 py-3.5 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary shrink-0">
              Shared Engineering Foundation:
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {SHARED_CAPABILITIES.map(({ label, icon: Icon }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground/85 bg-card border border-border/60 rounded-lg px-2.5 py-1"
                >
                  <Icon className="h-3.5 w-3.5 text-primary shrink-0" />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Direct Buyer & Partner Routing Cards */}
        <div className="max-w-6xl mx-auto space-y-4">
          <div className="text-center">
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground">
              Direct Entry Pathways — Choose How You Work With NeelStack
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BUYER_ROUTING.map((route) => {
              const Icon = route.icon
              return (
                <Link
                  key={route.title}
                  href={route.href}
                  className="group rounded-2xl border border-border/70 bg-card/60 hover:bg-card hover:border-primary/50 p-4 flex flex-col justify-between gap-3 transition-all shadow-2xs"
                >
                  <div className="space-y-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      {route.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {route.desc}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-primary">
                    {route.cta} <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
