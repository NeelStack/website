import { getSiteUrl } from '@/lib/site-url'
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Code,
  FileCheck,
  Flame,
  GraduationCap,
  Handshake,
  ShieldAlert,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react'
import { MarketingLayout } from '@/components/layouts/marketing-layout'
import { PageHero } from '@/components/ui/page-hero'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { Button } from '@/components/ui/button'
import { JsonLd } from '@/components/seo/json-ld'

export const metadata: Metadata = createPageMetadata({
  title: 'Careers, Fellowships & Talent Network',
  description:
    'Rolling talent tracks across India for full-stack and AI engineers, RLHF evaluators, IT recruitment partners, and technical interns.',
  path: '/careers',
  ogTitle: 'Careers, Fellowships & Talent Network | NeelStack',
  ogDescription:
    'Open rolling tracks for software engineers, AI evaluators, IT recruitment partners, and technical interns building DhruvaOS, ToolVines, and enterprise AI systems.',
})

const NETWORK_TRACKS = [
  {
    icon: Code,
    badge: 'Engineering · Rolling Intake',
    engagementType: 'Full-Time & Independent Contract',
    title: 'Software & AI Systems Engineers',
    description:
      'Next.js 16, TypeScript, Python FastAPI, PostgreSQL, AWS Cloud, and agentic AI workflow specialists supporting DhruvaOS, ToolVines, and enterprise delivery.',
    skills: ['TypeScript / React 19 / Next.js', 'Python FastAPI / PostgreSQL', 'LangGraph / RAG / MCP Pipelines'],
    href: '/contact?service=contract-engineering&subject=Engineer+Network+Application',
    ctaLabel: 'Apply as Engineer / Contractor',
  },
  {
    icon: FileCheck,
    badge: 'AI Operations · Remote India',
    engagementType: 'Project-Based / Independent Contributor',
    title: 'AI Model Evaluators & Data Annotators',
    description:
      'Domain specialists, multilingual Indian vernacular reviewers, and code evaluators conducting structured RLHF ranking, benchmark rubric scoring, and red-teaming QA.',
    skills: ['English & Regional Indian Languages', 'Code & Reasoning Verification', 'Rubric-Based Dual-Review QA'],
    href: '/contact?service=ai-data-annotation&subject=AI+Evaluator+Registration',
    ctaLabel: 'Join AI Evaluator Pool',
  },
  {
    icon: Handshake,
    badge: 'Recruitment & B2B · Pan-India',
    engagementType: 'Referral & Agency Partnership',
    title: 'IT Technical Recruiters & Staffing Partners',
    description:
      'Independent technical recruiters and IT sourcing partners collaborating with NeelStack on vetted developer placements, C2C/C2H requisitions, and talent referrals.',
    skills: ['Technical Candidate Vetting', 'C2C / C2H & Permanent IT Roles', 'Transparent Partner Governance'],
    href: '/contact?service=recruitment&subject=Recruitment+Partner+Onboarding',
    ctaLabel: 'Partner as Recruiter',
  },
  {
    icon: GraduationCap,
    badge: 'Gorakhpur & UP Hub · Hybrid',
    engagementType: '6-Week to 6-Month Apprenticeship',
    title: 'Engineering Interns & Applied R&D Fellows',
    description:
      'Hands-on software engineering and applied AI fellowships for students and graduates across Gorakhpur, Uttar Pradesh, and India contributing to test suites, UI components, and research prototypes.',
    skills: ['Production Git & CI/CD Workflows', 'Mentored PR Code Reviews', 'Applied AI & WebAssembly Labs'],
    href: '/contact?service=training&subject=Internship+and+Fellowship+Application',
    ctaLabel: 'Apply for Fellowship / Intern',
  },
]

const VALUES_BUILDERS = [
  {
    icon: Code,
    title: 'High-Agency Ownership',
    description: 'We value engineers and contributors who take clear ownership of tested, maintainable deliverables from API schema to user interface.',
  },
  {
    icon: Zap,
    title: 'Clear Role Distinctions',
    description: 'We clearly separate direct employees, independent contract developers, academic fellows, and external staffing partners with documented terms.',
  },
  {
    icon: Flame,
    title: 'Real Engineering Artifacts',
    description: 'Live repositories, documented system designs, and verifiable project reviews matter far more than keyword-stuffed resumes.',
  },
  {
    icon: ShieldAlert,
    title: 'Privacy & Data Minimization',
    description: 'Applicant submissions collect only professional experience, portfolio links, and contact details under India DPDP 2023 controls — no unnecessary sensitive documents.',
  },
]

export default function CareersPage() {
  const siteUrl = getSiteUrl()

  return (
    <MarketingLayout>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Join NeelStack Network — Careers, Fellowships & Talent Tracks',
          description:
            'Active rolling tracks for full-stack/AI software engineers, AI data evaluators, IT recruitment partners, and Gorakhpur engineering fellows at NeelStack Solutions.',
          url: `${siteUrl}/careers`,
          publisher: {
            '@type': 'Organization',
            name: 'NeelStack Solutions Private Limited',
            url: siteUrl,
          },
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Careers & Talent Network', path: '/careers' },
        ])}
      />
      <PageHero
        badge="Join NeelStack Network"
        title="Build Products, AI Systems & Digital Infrastructure With Us"
        description="Operating from Gorakhpur, Uttar Pradesh with distributed delivery across India, NeelStack maintains rolling talent and partner tracks across software engineering, AI evaluation, IT recruiting, and applied R&D fellowships."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Careers' }]}
      />

      {/* 4 Active Rolling Tracks */}
      <Section>
        <Container className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" />
              Rolling Intake · Software, AI Ops &amp; Fellowships
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-foreground">
              Four Active Engagement Tracks
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Every contributor and partner engagement operates under clear written agreements matching the collaboration model.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {NETWORK_TRACKS.map((track) => {
              const Icon = track.icon
              return (
                <div
                  key={track.title}
                  className="rounded-2xl border-2 border-border bg-card p-6 sm:p-7 flex flex-col justify-between space-y-5 tactile-card-3d hover:border-primary/50"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="text-[11px] font-mono font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/25">
                        {track.badge}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground block mb-1">
                        Model: {track.engagementType}
                      </span>
                      <h3 className="font-heading text-xl font-bold text-foreground">
                        {track.title}
                      </h3>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {track.description}
                    </p>

                    <ul className="space-y-1.5 pt-1">
                      {track.skills.map((skill) => (
                        <li key={skill} className="flex items-center gap-2 text-xs text-foreground/90 font-medium">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-border/60">
                    <Button asChild variant="3d-secondary" size="sm" className="w-full rounded-xl font-bold">
                      <Link href={track.href} className="flex items-center justify-center gap-2">
                        {track.ctaLabel} <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </Container>
      </Section>

      {/* What we value in engineers */}
      <Section className="bg-card border-t border-border">
        <Container>
          <div className="text-center mb-6 sm:mb-8">
            <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-3">
              Culture &amp; Governance
            </span>
            <h2 className="font-heading text-3xl font-extrabold text-foreground text-balance">
              How We Work With Builders &amp; Partners
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES_BUILDERS.map((value) => {
              const Icon = value.icon
              return (
                <div
                  key={value.title}
                  className="flex flex-col gap-3 rounded-2xl border border-border/70 bg-card/60 hover:bg-card/90 hover:border-primary/40 backdrop-blur-sm p-5 sm:p-6 transition-all"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>
        </Container>
      </Section>

      {/* Related links */}
      <Section>
        <Container>
          <div className="rounded-2xl border border-border/70 bg-card/60 backdrop-blur-sm p-6 sm:p-8 text-center max-w-3xl mx-auto space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
              Ready to Share Your Work?
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xl mx-auto">
              Include your GitHub, live project links, core domain, and location/availability. Looking for IT staffing or structured internship workshops instead?
            </p>
            <div className="flex flex-wrap justify-center items-center gap-3 pt-1">
              <Button asChild variant="3d-yellow" size="lg" className="rounded-xl font-bold">
                <Link href="/contact?subject=NeelStack+Talent+Application">
                  Submit Profile Online <ArrowRight className="h-4 w-4 ml-1.5" />
                </Link>
              </Button>
              <Button asChild variant="3d-secondary" size="lg" className="rounded-xl font-bold">
                <Link href="/training">Explore Training &amp; Internships</Link>
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </MarketingLayout>
  )
}
