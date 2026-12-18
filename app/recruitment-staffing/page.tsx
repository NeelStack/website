import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Code2,
  Handshake,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import { MarketingLayout } from '@/components/layouts/marketing-layout'
import { PageHero } from '@/components/ui/page-hero'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { Button } from '@/components/ui/button'
import { CTASection } from '@/components/ui/cta-section'
import { FAQAccordion } from '@/components/ui/faq-accordion'
import { JsonLd } from '@/components/seo/json-ld'
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo'
import { getSiteUrl } from '@/lib/site-url'
import { SITE_CONFIG } from '@/constants/site'

export const metadata: Metadata = createPageMetadata({
  title: 'IT Recruitment & Contract Staffing',
  description:
    'Contract software developers, dedicated engineering pods, C2C/C2H placements, and permanent IT recruitment partnerships under transparent MSAs.',
  path: '/recruitment-staffing',
  ogTitle: 'IT Recruitment & Contract Staffing | NeelStack',
  ogDescription:
    'Flexible IT staffing, vetted software developers, managed engineering pods, and technical recruitment partner programs under transparent MSAs.',
})

const STAFFING_MODELS = [
  {
    icon: Users,
    badge: 'Staff Augmentation',
    title: 'Contract Software Developers',
    description:
      'Vetted software, AI, cloud, and QA engineers integrated directly into your daily sprints across Next.js, TypeScript, Python FastAPI, Java, and AWS workflows.',
    highlights: [
      'Structured technical code-review & system screening',
      'Typical candidate shortlisting within 2–3 business days',
      'Flexible monthly contracts with clear notice & handover terms',
    ],
    href: '/services/contract-engineering',
    ctaLabel: 'Contract Engineering Specs',
  },
  {
    icon: Layers,
    badge: 'Managed Squads',
    title: 'Dedicated Engineering Pods',
    description:
      'Self-managed cross-functional teams (3–8 specialists pairing a Tech Lead, Full-Stack/AI engineers, and QA) aligned to accelerate product roadmaps.',
    highlights: [
      'Structured 7–10 business day pod mobilization window',
      'Weekly sprint demos, transparent PRs & CI verification',
      'Client IP transfers per signed MSA / milestone settlement',
    ],
    href: '/services/dedicated-teams',
    ctaLabel: 'Dedicated Pods Overview',
  },
  {
    icon: Briefcase,
    badge: 'Talent Sourcing',
    title: 'Permanent Hiring & Contract-to-Hire (C2H)',
    description:
      'Targeted technical sourcing for full-time roles and evaluation-based C2H transitions so hiring teams verify real codebase collaboration before full conversion.',
    highlights: [
      'Technical role calibration before candidate outreach',
      'Code portfolio & practical architecture vetting',
      'Structured replacement & probation milestone clarity',
    ],
    href: '/contact?service=recruitment&subject=Permanent+or+C2H+IT+Hiring',
    ctaLabel: 'Request Talent Scoping',
  },
  {
    icon: Handshake,
    badge: 'Agency & Recruiter Network',
    title: 'IT Recruitment & C2C Partner Program',
    description:
      'Collaborative C2C staffing, white-label SI subcontracting, and transparent technical referral partnerships with IT consultancies and independent recruiters.',
    highlights: [
      'Standardized NDA, C2C & non-circumvention agreements',
      'Clear GST-compliant B2B invoicing across India & global currencies',
      'Direct access to our active engineer & evaluator talent registry',
    ],
    href: '/partnerships',
    ctaLabel: 'Explore Vendor Partnerships',
  },
]

const ROLE_SPECIALTIES = [
  'Next.js 16 / React / TypeScript UI Engineers',
  'Python FastAPI / Microservices & PostgreSQL Developers',
  'Agentic AI, LangGraph, RAG & MCP Engineers',
  'Cloud DevOps, AWS S3 / ECS / Kubernetes Engineers',
  'Mobile Cross-Platform Engineers (React Native / Flutter)',
  'QA Automation, Playwright & Performance Engineers',
]

const STAFFING_FAQS = [
  {
    question: 'Does NeelStack focus strictly on technology and IT staffing?',
    answer:
      'Yes. On neelstack.com, our staffing, contracting, and recruitment services focus strictly on software engineering, AI/ML developers, cloud DevOps, QA engineers, and technical AI data evaluators.',
  },
  {
    question: 'How do you distinguish independent contractors, employees, and agency partners?',
    answer:
      'Every engagement explicitly specifies the legal relationship in written agreements (MSA, SOW, C2C agreement, or partner referral schedule) alongside GST invoicing, confidentiality, and IP ownership provisions.',
  },
  {
    question: 'How does IP transfer work for contract engineers and dedicated pods?',
    answer:
      'Consistent with our Terms of Service and Partnerships framework, work product created for client engagements transfers upon settlement of applicable milestone invoices or full contract payment per the executed MSA.',
  },
]

export default function RecruitmentStaffingPage() {
  const siteUrl = getSiteUrl()

  return (
    <MarketingLayout>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'IT Recruitment, Contract Developers & Engineering Staffing',
          description:
            'Contract software developers, dedicated engineering pods, C2C/C2H IT hiring, and technical recruitment partnerships delivered by NeelStack Solutions.',
          url: `${siteUrl}/recruitment-staffing`,
          provider: {
            '@type': 'Organization',
            name: SITE_CONFIG.legalName,
            url: siteUrl,
          },
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: 'IT Recruitment & Staffing', path: '/recruitment-staffing' },
        ])}
      />

      <PageHero
        badge="IT Talent & Engineering Capacity"
        title="IT Recruitment, Contract Developers & Dedicated Pods"
        description="Access technically screened software engineers, managed delivery pods, C2H hires, and structured recruitment partner workflows built by practitioners who ship software daily."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'IT Recruitment & Staffing' },
        ]}
      />

      {/* 4 Staffing Pillars */}
      <Section>
        <Container className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {STAFFING_MODELS.map((model) => {
              const Icon = model.icon
              return (
                <div
                  key={model.title}
                  className="rounded-2xl border-2 border-border bg-card p-6 sm:p-7 flex flex-col justify-between space-y-5 tactile-card-3d hover:border-primary/50"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="text-[11px] font-mono font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/25">
                        {model.badge}
                      </span>
                    </div>

                    <h2 className="font-heading text-xl font-bold text-foreground">{model.title}</h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">{model.description}</p>

                    <ul className="space-y-1.5 pt-1">
                      {model.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-foreground/90 font-medium">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-border/50">
                    <Link href={model.href} className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline">
                      {model.ctaLabel} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </Container>
      </Section>

      {/* Core Tech Domains */}
      <Section className="bg-surface/60 border-y border-border/60">
        <Container className="max-w-5xl space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary">
              Technical Domains Covered
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
              Specializations Evaluated by Practicing Architects
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {ROLE_SPECIALTIES.map((role) => (
              <div key={role} className="rounded-xl border border-border bg-card p-4 flex items-center gap-3">
                <Code2 className="h-4 w-4 text-primary shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-foreground">{role}</span>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Button asChild variant="3d-yellow" size="lg" className="rounded-xl font-bold">
              <Link href="/contact?service=recruitment#form">
                Request Developer Profiles <ArrowRight className="h-4 w-4 ml-1.5" />
              </Link>
            </Button>
            <Button asChild variant="3d-secondary" size="lg" className="rounded-xl font-bold">
              <Link href="/careers">Join Candidate &amp; Recruiter Network</Link>
            </Button>
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-foreground text-center mb-6">
            IT Staffing &amp; Contracting FAQ
          </h2>
          <FAQAccordion items={STAFFING_FAQS} />
        </Container>
      </Section>

      <CTASection
        title="Scale Engineering Capacity Without Long Hiring Delays"
        description="Tell us your required tech stack, engagement duration, or referral partnership goals."
        primaryLabel="Discuss Staffing Needs"
        primaryHref="/contact?service=recruitment#form"
        secondaryLabel="Review Vendor Partnerships"
        secondaryHref="/partnerships"
      />
    </MarketingLayout>
  )
}
