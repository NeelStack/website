import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Code2,
  FileCheck,
  Languages,
  Layers,
  ShieldCheck,
  Sparkles,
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
  title: 'AI Data Operations, RLHF & QA',
  description:
    'Structured RLHF preference evaluation, multilingual Indian dataset annotation, code grading, and pilot-calibrated human-in-the-loop quality assurance.',
  path: '/ai-data-operations',
  ogTitle: 'AI Data Operations, Evaluation & Annotation | NeelStack',
  ogDescription:
    'Transparent, rubric-driven AI data annotation, RLHF model evaluation, and dual-review human QA calibrated on scoped pilot batches.',
})

const CAPABILITIES = [
  {
    icon: Sparkles,
    title: 'RLHF & Preference Ranking',
    description:
      'Side-by-side LLM response evaluation scored against explicit helpfulness, harmlessness, instruction adherence, and domain accuracy rubrics.',
    href: '/services/ai-model-evaluation',
  },
  {
    icon: Code2,
    title: 'Code, Tool-Use & Agent Trace QA',
    description:
      'Software engineers verify Python, TypeScript, SQL, and JSON tool-call trajectories for agentic workflows and MCP benchmarks.',
    href: '/services/ai-model-evaluation',
  },
  {
    icon: Languages,
    title: 'Multilingual & Regional Context Annotation',
    description:
      'Native-speaker evaluation and ground-truth dataset curation across English and key Indian languages calibrated to customer guidelines.',
    href: '/services/ai-data-annotation',
  },
  {
    icon: ShieldCheck,
    title: 'Dual-Review QA & Agreement Calibration',
    description:
      'Multi-pass human review, adjudicated edge cases, and transparent agreement metrics measured directly on your pilot dataset before scaling batches.',
    href: '/services/ai-data-annotation',
  },
]

const SAMPLE_RUBRIC = [
  { field: 'Task Schema', value: 'JSONL / SFT Pair / Trajectory Trace' },
  { field: 'Primary Verification', value: 'Contributor annotation against versioned guideline rubric' },
  { field: 'Secondary QA Gate', value: 'Senior reviewer audit sample & rubric edge-case adjudication' },
  { field: 'Pilot Calibration', value: 'Measured inter-annotator agreement baseline established during initial pilot batch' },
  { field: 'Data Handling', value: 'Environment-isolated workspaces under bilateral NDA & zero training retention' },
]

export default function AiDataOperationsPage() {
  const siteUrl = getSiteUrl()

  return (
    <MarketingLayout>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'AI Data Operations & Human Model Evaluation',
          description:
            'Human-in-the-loop AI model evaluation, RLHF preference ranking, code trace QA, and structured dataset annotation services.',
          url: `${siteUrl}/ai-data-operations`,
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
          { name: 'AI Data Operations', path: '/ai-data-operations' },
        ])}
      />

      <PageHero
        badge="Human-in-the-Loop AI Ops"
        title="AI Data Operations, Model Evaluation & Rubric QA"
        description="Structured human evaluation, software trace verification, and multilingual annotation workflows — calibrated transparently through scoped pilot batches rather than blanket guarantees."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'AI Data Operations' },
        ]}
      />

      {/* Core Workflows */}
      <Section>
        <Container className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon
              return (
                <div
                  key={cap.title}
                  className="rounded-2xl border-2 border-border bg-card p-6 space-y-4 tactile-card-3d hover:border-primary/50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-heading text-xl font-bold text-foreground">{cap.title}</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">{cap.description}</p>
                  <Link href={cap.href} className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline">
                    View Technical Service Spec <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )
            })}
          </div>
        </Container>
      </Section>

      {/* Transparent Pilot & QA Methodology */}
      <Section className="bg-surface/60 border-y border-border/60">
        <Container className="max-w-4xl space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary">
              QA &amp; Onboarding Protocol
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
              How Every AI Data Engagement Starts
            </h2>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              We establish rubric clarity, sample batch throughput, and real inter-annotator agreement baselines on a small calibration batch before expanding volume.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-border bg-card overflow-hidden">
            <div className="divide-y divide-border/70">
              {SAMPLE_RUBRIC.map((item) => (
                <div key={item.field} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    {item.field}
                  </span>
                  <span className="text-xs sm:text-sm text-foreground font-medium sm:text-right">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Button asChild variant="3d-yellow" size="lg" className="rounded-xl font-bold">
              <Link href="/contact?service=ai-data-annotation#form">
                Scope a Pilot Evaluation Batch <ArrowRight className="h-4 w-4 ml-1.5" />
              </Link>
            </Button>
            <Button asChild variant="3d-secondary" size="lg" className="rounded-xl font-bold">
              <Link href="/careers">Join Evaluator Contributor Pool</Link>
            </Button>
          </div>
        </Container>
      </Section>

      <CTASection
        title="Need Reliable Human Evaluation for Your AI Models?"
        description="Share your dataset schema, rubric, or target domain for a focused calibration pilot."
        primaryLabel="Request Pilot Scoping"
        primaryHref="/contact?service=ai-data-annotation#form"
        secondaryLabel="Explore AI Engineering Services"
        secondaryHref="/services/ai-development"
      />
    </MarketingLayout>
  )
}
