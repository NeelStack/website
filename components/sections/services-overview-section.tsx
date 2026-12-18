import Link from 'next/link'
import {
  ArrowRight,
  Code2,
  Bot,
  Cloud,
  RefreshCw,
  Users,
  CheckCircle2,
} from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'

const SERVICES = [
  {
    id: 'custom-software',
    number: '01',
    title: 'Custom Software Development',
    category: 'Enterprise Engineering',
    description:
      'Tailored business applications, internal workflow platforms, client portals, and multi-tenant systems built around your specific operations.',
    tags: ['Custom ERP', 'B2B Portals', 'Workflow Engines'],
    icon: Code2,
    href: '/services/custom-software',
    accent: 'text-blue-500 dark:text-cyan-400',
    iconBg: 'bg-blue-500/10 border-blue-500/30 text-blue-500 dark:text-cyan-400',
    topGlow: 'from-blue-500/10 to-transparent',
    borderHover: 'hover:border-blue-500/50',
  },
  {
    id: 'ai-development',
    number: '02',
    title: 'AI & Autonomous Agents',
    category: 'Intelligent Systems',
    description:
      'Custom LLM applications, RAG search pipelines, task-executing autonomous agents, and computer vision systems embedded directly into your tools.',
    tags: ['AI Agents', 'RAG Pipelines', 'LLM Fine-Tuning'],
    icon: Bot,
    href: '/services/ai-development',
    accent: 'text-violet-500 dark:text-violet-400',
    iconBg: 'bg-violet-500/10 border-violet-500/30 text-violet-500 dark:text-violet-400',
    topGlow: 'from-violet-500/10 to-transparent',
    borderHover: 'hover:border-violet-500/50',
  },
  {
    id: 'legacy-modernization',
    number: '03',
    title: 'Legacy System Modernization',
    category: 'Refactoring & Migration',
    description:
      'Deconstruct fragile legacy monoliths into scalable microservices and modern APIs with structured cutovers and rollback safeguards.',
    tags: ['Monolith Deconstruction', 'Phased Cutover', 'API Facades'],
    icon: RefreshCw,
    href: '/services/legacy-modernisation',
    accent: 'text-indigo-500 dark:text-indigo-400',
    iconBg: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-500 dark:text-indigo-400',
    topGlow: 'from-indigo-500/10 to-transparent',
    borderHover: 'hover:border-indigo-500/50',
  },
  {
    id: 'cloud-devops',
    number: '04',
    title: 'Cloud Architecture & DevOps',
    category: 'Infrastructure & Scale',
    description:
      'Resilient AWS and multi-cloud deployments, automated CI/CD release pipelines, Kubernetes clustering, Terraform IaC, and automated health alerting.',
    tags: ['AWS / CloudFront / K8s', 'Terraform IaC', 'CI/CD Automation'],
    icon: Cloud,
    href: '/services/devops-cloud',
    accent: 'text-amber-500 dark:text-amber-400',
    iconBg: 'bg-amber-500/10 border-amber-500/30 text-amber-500 dark:text-amber-400',
    topGlow: 'from-amber-500/10 to-transparent',
    borderHover: 'hover:border-amber-500/50',
  },
  {
    id: 'dedicated-teams',
    number: '05',
    title: 'IT Staffing & Engineering Pods',
    category: 'IT Talent & Contracting',
    description:
      'Vetted contract software engineers, managed agile pods, C2C/C2H placements, and IT recruitment partnerships aligned directly to your sprint roadmap.',
    tags: ['Contract Engineers', 'Engineering Pods', 'IT Recruitment'],
    icon: Users,
    href: '/recruitment-staffing',
    accent: 'text-emerald-500 dark:text-emerald-400',
    iconBg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500 dark:text-emerald-400',
    topGlow: 'from-emerald-500/10 to-transparent',
    borderHover: 'hover:border-emerald-500/50',
  },
  {
    id: 'ai-model-evaluation',
    number: '06',
    title: 'AI Model Evaluation & Data Ops',
    category: 'Human-in-the-Loop QA',
    description:
      'Human-in-the-loop LLM evaluation, Indian regional & code dataset annotation, RLHF preference ranking, and rubric-driven dual-review QA pipelines.',
    tags: ['RLHF Alignment', 'Vernacular Data Ops', 'Rubric QA Audits'],
    icon: CheckCircle2,
    href: '/ai-data-operations',
    accent: 'text-cyan-500 dark:text-cyan-400',
    iconBg: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-500 dark:text-cyan-400',
    topGlow: 'from-cyan-500/10 to-transparent',
    borderHover: 'hover:border-cyan-500/50',
  },
]

export function ServicesOverviewSection() {
  return (
    <section id="services" className="py-10 sm:py-14 md:py-16 lg:py-20 relative overflow-hidden bg-transparent">
      {/* Ambient background glow */}
      <div
        className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-blue-500/5 blur-[140px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-0 w-96 h-96 rounded-full bg-violet-500/5 blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <Container className="space-y-8 sm:space-y-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-3.5 py-1 rounded-full border border-primary/25">
            Engineering Capabilities
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground tracking-tight text-balance">
            Our Core Software Engineering Services
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Senior engineering teams building AI-powered products, LLM integrations, autonomous agents, chatbots, and enterprise software tailored to your business.
          </p>
        </div>

        {/* Architectural Capabilities Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {SERVICES.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.id}
                className="group rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-5 bg-card/70 dark:bg-[#0c1222]/70 hover:bg-card dark:hover:bg-[#0c1222] border border-border/70 hover:border-primary/40 backdrop-blur-sm transition-all duration-200 relative overflow-hidden shadow-xs hover:shadow-md h-full"
              >
                <div className="space-y-3.5 relative z-10">
                  {/* Item Header: Icon + Category + Number */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary group-hover:scale-105 transition-transform shrink-0">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                        {service.category}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-bold text-muted-foreground/60 bg-muted/40 dark:bg-white/[0.04] px-2 py-0.5 rounded border border-border/40">
                      {service.number}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>

                  {/* Deliverables */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/75 block">
                      Core Deliverables
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-medium text-foreground/80 bg-muted/60 dark:bg-white/[0.04] px-2 py-0.5 rounded border border-border/50"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action Link */}
                <div className="pt-3 border-t border-border/50 relative z-10 flex items-center justify-between">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:gap-2 transition-all"
                  >
                    Explore Service Details <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom Navigation CTAs */}
        <div className="pt-4 text-center">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              asChild
              variant="3d-primary"
              size="lg"
              className="h-12 px-8 font-bold rounded-xl shadow-lg"
            >
              <Link href="/services" className="gap-2 flex items-center justify-center">
                Explore All 16 Services <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="3d-secondary"
              size="lg"
              className="h-12 px-7 font-bold rounded-xl"
            >
              <Link href="/government-solutions" className="gap-2 flex items-center justify-center">
                Gov &amp; Institutional Solutions <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
