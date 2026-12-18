import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Bot,
  Code2,
  Cpu,
  FileText,
  GraduationCap,
  Layers,
  Lock,
  Sparkles,
  Wrench,
} from 'lucide-react'
import { MarketingLayout } from '@/components/layouts/marketing-layout'
import { PageHero } from '@/components/ui/page-hero'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { Button } from '@/components/ui/button'
import { CTASection } from '@/components/ui/cta-section'
import { JsonLd } from '@/components/seo/json-ld'
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo'
import { getSiteUrl } from '@/lib/site-url'
import { SITE_CONFIG } from '@/constants/site'

export const metadata: Metadata = createPageMetadata({
  title: 'Applied R&D & Digital Capacity',
  description:
    'Applied agentic AI research, multi-tenant DPDP-ready systems (DhruvaOS), browser-native WASM engines, and technical fellowships in Uttar Pradesh.',
  path: '/research-innovation',
  ogTitle: 'Applied R&D & Capacity Building | NeelStack',
  ogDescription:
    'How NeelStack connects proprietary software R&D, open engineering architecture documentation, and regional technical capacity building.',
})

const RESEARCH_THEMES = [
  {
    icon: Bot,
    badge: 'Agentic Systems R&D',
    title: 'Tool-Safe Multi-Agent Governance & MCP',
    description:
      'Exploring bounded agent autonomy with Abstract Syntax Tree validation, typed schema checks, human-approval gates, and Model Context Protocol (MCP) tool interfaces.',
    href: '/whitepapers/ai-company-operating-system',
    ctaLabel: 'Read Architectural Whitepaper',
  },
  {
    icon: GraduationCap,
    badge: 'EdTech Innovation',
    title: 'DhruvaOS · Multi-Tenant Institutional Infrastructure',
    description:
      'Designing PostgreSQL Row-Level Security (RLS), consent-aware DPDP 2023 student workflows, and vernacular-ready campus automation for Tier-2 and Tier-3 schools in India.',
    href: '/products/dhruvaos',
    ctaLabel: 'Inspect DhruvaOS Platform',
  },
  {
    icon: Lock,
    badge: 'Privacy Compute R&D',
    title: 'Zero-Retention Client-Side WebAssembly Engines',
    description:
      'Shifting document parsing, image optimization, and cryptography utilities directly into client browser memory via Rust WebAssembly on ToolVines with zero server storage.',
    href: '/products/toolvines',
    ctaLabel: 'Explore ToolVines Engine',
  },
  {
    icon: Code2,
    badge: 'Capacity Building',
    title: 'Gorakhpur & UP Engineering Fellowships & FDPs',
    description:
      'Mentoring engineering interns, faculty participants, and emerging builders on full-stack TypeScript, FastAPI systems, cloud edge infrastructure, and ethical AI evaluation.',
    href: '/training',
    ctaLabel: 'Explore Training Programs',
  },
]

export default function ResearchInnovationPage() {
  const siteUrl = getSiteUrl()

  return (
    <MarketingLayout>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Innovation, Applied R&D & Digital Capacity Building — NeelStack',
          description:
            'Applied AI engineering research, software platform R&D, whitepapers, and technical capacity building initiatives by NeelStack Solutions Private Limited.',
          url: `${siteUrl}/research-innovation`,
          publisher: {
            '@type': 'Organization',
            name: SITE_CONFIG.legalName,
            url: siteUrl,
          },
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Research & Innovation', path: '/research-innovation' },
        ])}
      />

      <PageHero
        badge="Pillar 04 · Research & Innovation"
        title="Applied Software R&D, AI Systems & Technical Capacity Building"
        description="Grounded research focused directly on real product reliability, privacy-preserving architectures, institutional digitization in India, and hands-on engineering skill development."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Research & Innovation' },
        ]}
      />

      <Section>
        <Container className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {RESEARCH_THEMES.map((theme) => {
              const Icon = theme.icon
              return (
                <div
                  key={theme.title}
                  className="rounded-2xl border-2 border-border bg-card p-6 sm:p-7 flex flex-col justify-between space-y-4 tactile-card-3d hover:border-primary/50"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="text-[11px] font-mono font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/25">
                        {theme.badge}
                      </span>
                    </div>
                    <h2 className="font-heading text-xl font-bold text-foreground">{theme.title}</h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">{theme.description}</p>
                  </div>
                  <div className="pt-3 border-t border-border/50">
                    <Link href={theme.href} className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline">
                      {theme.ctaLabel} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </Container>
      </Section>

      <Section className="bg-surface/60 border-t border-border/60">
        <Container className="max-w-4xl text-center space-y-5">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Publications &amp; Institutional Collaboration
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
            Open Architectural Notes, Whitepapers &amp; Pilot Partnerships
          </h2>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Explore our published engineering architecture whitepapers, blog benchmarks, and academic or incubator partnership tracks operating out of Gorakhpur, Uttar Pradesh.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button asChild variant="3d-yellow" size="lg" className="rounded-xl font-bold">
              <Link href="/whitepapers">Browse Whitepapers</Link>
            </Button>
            <Button asChild variant="3d-secondary" size="lg" className="rounded-xl font-bold">
              <Link href="/government-solutions">Gov &amp; Grant Readiness</Link>
            </Button>
            <Button asChild variant="3d-secondary" size="lg" className="rounded-xl font-bold">
              <Link href="/careers">Join Research / Intern Track</Link>
            </Button>
          </div>
        </Container>
      </Section>

      <CTASection
        title="Partner With NeelStack on Applied Research or Pilot Systems"
        description="Incubators, academic institutions, and enterprise R&D leaders can collaborate directly with our engineering lab."
        primaryLabel="Initiate R&D Discussion"
        primaryHref="/contact?service=research#form"
        secondaryLabel="View Engineering Blog"
        secondaryHref="/blog"
      />
    </MarketingLayout>
  )
}
