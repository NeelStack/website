import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Boxes,
  Building,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  HeartPulse,
  Rocket,
  Zap,
  Users,
  Layers,
  Sparkles,
} from 'lucide-react'
import { MarketingLayout } from '@/components/layouts/marketing-layout'
import { PageHero } from '@/components/ui/page-hero'
import { Container } from '@/components/ui/container'
import { Section, SectionHeader } from '@/components/ui/section'
import { CTASection } from '@/components/ui/cta-section'
import { JsonLd } from '@/components/seo/json-ld'
import { createPageMetadata } from '@/lib/seo'
import { getSiteUrl } from '@/lib/site-url'

export const metadata: Metadata = createPageMetadata({
  title: 'Product & 2027–2030 Roadmap',
  description:
    'Transparent engineering roadmap: DhruvaOS Education ERP (in QA -> MVP -> modular verticals), ToolVines platform iterations, and AI delivery.',
  path: '/roadmap',
  ogTitle: 'Product & Engineering Roadmap (2026–2030) | NeelStack',
  ogDescription:
    'Track real development stages across DhruvaOS Education ERP QA, ToolVines product iterations, and IT/AI delivery capacity.',
  twitterDescription:
    'Track verified engineering milestones across DhruvaOS and ToolVines.',
})

const ROADMAP_ITEMS = [
  {
    title: 'DhruvaOS · Stage 1 (Now): Education ERP in QA',
    category: 'Pillar 01 · Flagship Modular Platform',
    status: 'In QA · Pilot Onboarding',
    statusBadge: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/25',
    icon: Zap,
    desc: 'Active QA verification across EducationOS modules (admissions, GST-ready fee ledger, attendance, gradebooks, and tenant-isolated RAG copilot) ahead of full school MVP rollout and initial institutional pilots.',
    features: [
      'Now: Complete QA testing & stabilization across core EducationOS modules',
      'Next (H1 2027): Release MVP & onboard initial pilot schools in UP / India',
      'After Validation (H2 2027–2028): Expand shared workflow & AI automation engine',
      'Long Term (2028–2030 Roadmap): Planned modular vertical apps (not live today)',
    ],
    link: '/products/dhruvaos',
    isExternal: false,
  },
  {
    title: 'ToolVines · Independent Digital Product Family',
    category: 'Pillar 02 · Browser Utility Platform',
    status: 'Live Platform · Expanding',
    statusBadge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    icon: FileText,
    desc: 'Maintained on its own independent product cycle at toolvines.com — pairing Rust WebAssembly browser compute and zero server storage with dedicated technical SEO, usage analytics, and developer workflow iterations.',
    features: [
      'Independent WASM tool roadmap & release cadence',
      'Zero server-side document retention (in-browser compute)',
      'Organic developer SEO & workflow analytics refinement',
      'Future pro/team workspace experiments on top of free utilities',
    ],
    link: '/products/toolvines',
    isExternal: false,
  },
  {
    title: 'Services, Staffing, Gov & Innovation Tracks',
    category: 'Pillars 03 & 04 · Commercial & Institutional',
    status: 'Active Delivery · 2027 Focus',
    statusBadge: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    icon: Users,
    desc: 'Expanding B2B software engineering, AI agent integration, AI data operations, IT contract staffing, Startup India/regional grant deliverables, and GeM/institutional portal readiness.',
    features: [
      'Dedicated IT engineering pods & contract staffing workflows',
      'Pilot-calibrated AI data annotation & RLHF evaluation pipelines',
      'Gorakhpur / UP technical internships & applied R&D collaborations',
      'Separate grant vs procurement capability dossiers',
    ],
    link: '/government-solutions',
    isExternal: false,
  },
]

export default function RoadmapPage() {
  const siteUrl = getSiteUrl()

  return (
    <MarketingLayout>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'NeelStack Public Product Roadmap',
          description: 'Development stages, live platforms, and planned software products engineered by NeelStack Solutions.',
          url: `${siteUrl}/roadmap`,
          itemListElement: ROADMAP_ITEMS.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'SoftwareApplication',
              name: item.title,
              applicationCategory: item.category,
              description: item.desc,
              url: item.link.startsWith('http') ? item.link : `${siteUrl}${item.link}`,
            },
          })),
        }}
      />
      <PageHero
        badge="Building In Public"
        title="Public Product Roadmap"
        description="Transparent visibility into the proprietary software platforms we are designing, building, and deploying."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Roadmap' }]}
      />

      <Section>
        <Container>
          <SectionHeader
            badge="Pipeline Overview"
            title="Current Stage & Development Pipeline"
            description="Our product ecosystem spans productivity tools, education operating systems, citizen tech, and enterprise AI."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROADMAP_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border-2 border-border bg-card p-6 flex flex-col justify-between space-y-5 tactile-card-3d hover:border-primary/50"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className={`text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${item.statusBadge}`}>
                        {item.status}
                      </span>
                    </div>

                    <div>
                      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1">
                        {item.category}
                      </span>
                      <h3 className="font-heading text-xl font-bold text-foreground">{item.title}</h3>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>

                    <ul className="space-y-1.5 pt-2" aria-label={`Features for ${item.title}`}>
                      {item.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {item.link !== '#' && (
                    <div className="pt-4 border-t border-border/40">
                      {item.isExternal ? (
                        <Link
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                        >
                          Visit Live Product <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      ) : (
                        <Link
                          href={item.link}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                        >
                          View Product Details →
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </Container>
      </Section>

      <CTASection
        title="Interested in early beta access or partnership?"
        description="Reach out to our product development team to join beta waitlists or discuss early access."
        primaryLabel="Join Product Waitlist"
        primaryHref="/contact"
      />
    </MarketingLayout>
  )
}
