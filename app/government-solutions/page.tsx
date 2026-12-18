import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Code2,
  FileCheck2,
  GraduationCap,
  Handshake,
  Landmark,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { MarketingLayout } from '@/components/layouts/marketing-layout'
import { PageHero } from '@/components/ui/page-hero'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { Button } from '@/components/ui/button'
import { CTASection } from '@/components/ui/cta-section'
import { AccreditationBadges } from '@/components/ui/accreditation-badges'
import { JsonLd } from '@/components/seo/json-ld'
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo'
import { getSiteUrl } from '@/lib/site-url'
import { SITE_CONFIG } from '@/constants/site'

export const metadata: Metadata = createPageMetadata({
  title: 'Government & Institutional Tech',
  description:
    'DPIIT-recognized technology partner for institutional digitization, education ERP pilots, government portals (GeM, CPPP, UP eTender), and AI R&D.',
  path: '/government-solutions',
  ogTitle: 'Government & Institutional Technology Solutions | NeelStack',
  ogDescription:
    'Structured software engineering, DhruvaOS education digitization, applied AI innovation, skill capacity building, and SI subcontracting for public and institutional stakeholders.',
})

const ENGAGEMENT_TRACKS = [
  {
    code: 'TRACK A',
    title: 'Startup Grants & Innovation Programmes',
    icon: Sparkles,
    targets: 'Startup India (SISFS) · UP StartinUP · MeitY · Incubators',
    focus: 'Flagship DhruvaOS Product IP & Applied AI R&D',
    description:
      'Product-led innovation proposals centered on DhruvaOS (EducationOS currently in QA), Indian institutional digitization, multi-tenant DPDP 2023 compliance engineering, and Tier-2 Uttar Pradesh deep-tech job creation.',
    href: '/products/dhruvaos',
    ctaLabel: 'Review DhruvaOS Product Architecture',
  },
  {
    code: 'TRACK B',
    title: 'Government IT Projects & Digital Infrastructure',
    icon: Landmark,
    targets: 'GeM · CPPP · UP eTender · Department Portals',
    focus: 'Custom Software, Portals, Cloud Migration & AI Systems',
    description:
      'Dedicated capability statements, statutory documentation, and technical architecture delivery for citizen information workflows, institutional dashboards, API integrations, and cloud modernization.',
    href: '/industries/government',
    ctaLabel: 'Explore Public Sector Engineering',
  },
  {
    code: 'TRACK C',
    title: 'Education & Institutional Digitization',
    icon: GraduationCap,
    targets: 'K-12 Schools · Colleges · Educational Trusts · Boards',
    focus: 'DhruvaOS EducationOS Pilot & Campus Workflows',
    description:
      'Structured school onboarding covering admissions workflows, GST-ready fee reconciliation, academic timetables, parent communication portals, and role-based campus analytics.',
    href: '/book-consultation?product=dhruvaos',
    ctaLabel: 'Schedule Institutional Walkthrough',
  },
  {
    code: 'TRACK D',
    title: 'Digital Skill Development & Capacity Building',
    icon: BookOpen,
    targets: 'Engineering Colleges · Universities · State Skill Missions',
    focus: 'Software, AI Labs, Internships & Faculty Workshops',
    description:
      'Hands-on software development internships in Gorakhpur and Uttar Pradesh, AI engineering curriculum upskilling, and faculty development workshops bridging academic labs and industry standards.',
    href: '/training',
    ctaLabel: 'Explore Training Programs',
  },
  {
    code: 'TRACK E',
    title: 'System Integrator (SI) Subcontracting',
    icon: Handshake,
    targets: 'Prime Contractors · Gov Vendors · IT Consultancies',
    focus: 'Contract Developers, Delivery Pods & AI Data QA',
    description:
      'Responsive engineering execution partner supporting prime vendors with vetted Next.js, Python FastAPI, Java, Cloud DevOps developers, white-label feature modules, and AI data operations under strict NDA.',
    href: '/partnerships',
    ctaLabel: 'Review SI Partnership Terms',
  },
]

const PORTAL_READINESS = [
  { channel: 'Startup India (DPIIT)', status: 'Active · DIPP278202', scope: 'DPIIT-recognized startup innovation & product R&D alignment' },
  { channel: 'UP StartinUP / State Innovation', status: 'Gorakhpur, UP Domicile', scope: 'Regional Tier-2 software product & institutional employment tracks' },
  { channel: 'GeM & CPPP / UP eTender', status: 'Capability Profile Ready', scope: 'Software development, IT services & system subcontracting documentation' },
  { channel: 'MeitY & Academic Incubators', status: 'Technical Dossier Aligned', scope: 'Applied AI, multilingual RAG & EducationOS platform milestones' },
]

export default function GovernmentSolutionsPage() {
  const siteUrl = getSiteUrl()

  return (
    <MarketingLayout>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Government & Institutional Technology Solutions',
          description:
            'Institutional digitization, custom software portals, AI systems, skill capacity building, and SI subcontracting delivered by NeelStack Solutions Private Limited.',
          url: `${siteUrl}/government-solutions`,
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
          { name: 'Government & Institutional Solutions', path: '/government-solutions' },
        ])}
      />

      <PageHero
        badge="Government & Institutional Pathways"
        title="Technology Platforms, Applied R&D & Institutional Delivery"
        description="One verified Indian technology company offering distinct, purpose-built proposals across institutional digitization, public-sector software portals, digital skills training, SI subcontracting, and startup innovation programs."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Government & Institutional Solutions' },
        ]}
      />

      <AccreditationBadges />

      {/* Critical Distinction Note */}
      <Section className="pb-4">
        <Container>
          <div className="max-w-5xl mx-auto rounded-2xl border-2 border-amber-500/30 bg-amber-500/5 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                <ShieldCheck className="h-4 w-4" />
                Clear Governance Principle
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
                Single Corporate Baseline. Purpose-Specific Proposals.
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                A startup innovation grant evaluates technical R&amp;D and product IP, whereas a procurement tender evaluates statutory eligibility, technical capability, and delivery readiness. We tailor separate evidence dossiers for each channel using verifiable company and product facts only.
              </p>
            </div>
            <Button asChild variant="3d-yellow" size="lg" className="rounded-xl font-bold shrink-0">
              <Link href="/contact?service=government&subject=Government+or+Institutional+Inquiry">
                Request Capability Profile <ArrowRight className="h-4 w-4 ml-1.5" />
              </Link>
            </Button>
          </div>
        </Container>
      </Section>

      {/* 5 Institutional Tracks */}
      <Section>
        <Container className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-foreground">
              Five Public &amp; Institutional Engagement Models
            </h2>
            <p className="text-sm text-muted-foreground">
              Structured engagement pathways tailored to institutions, prime contractors, academic partners, and innovation evaluators.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {ENGAGEMENT_TRACKS.map((track) => {
              const Icon = track.icon
              return (
                <div
                  key={track.code}
                  className="rounded-2xl border-2 border-border bg-card p-6 flex flex-col justify-between space-y-4 tactile-card-3d hover:border-primary/50"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="text-[11px] font-mono font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/25">
                        {track.code}
                      </span>
                    </div>
                    <div>
                      <p className="text-[11px] font-mono text-muted-foreground">{track.targets}</p>
                      <h3 className="font-heading text-lg font-bold text-foreground mt-0.5">{track.title}</h3>
                    </div>
                    <p className="text-xs font-semibold text-primary">{track.focus}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{track.description}</p>
                  </div>
                  <div className="pt-3 border-t border-border/50">
                    <Link href={track.href} className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline">
                      {track.ctaLabel} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </Container>
      </Section>

      {/* Channel Matrix */}
      <Section className="bg-surface/60 border-t border-border/60">
        <Container className="max-w-5xl space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary">
              Ecosystem Alignment
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
              Institutional &amp; Statutory Channel Readiness
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PORTAL_READINESS.map((row) => (
              <div key={row.channel} className="rounded-2xl border border-border bg-card p-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-sm font-bold text-foreground flex items-center gap-2">
                    <FileCheck2 className="h-4 w-4 text-primary shrink-0" />
                    {row.channel}
                  </h3>
                  <span className="text-[11px] font-mono font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    {row.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{row.scope}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <CTASection
        title="Collaborate With NeelStack on Institutional Technology"
        description="Request our statutory credentials dossier, discuss SI subcontracting, or explore an EducationOS school digitization pilot."
        primaryLabel="Submit Institutional Inquiry"
        primaryHref="/contact?service=government#form"
        secondaryLabel="View About & Credentials"
        secondaryHref="/about"
      />
    </MarketingLayout>
  )
}
