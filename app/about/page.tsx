import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Code,
  Compass,
  Cpu,
  Layers,
  Hourglass,
  Lock,
  LineChart,
  Terminal,
  Activity,
  Heart,
  Shield,
  Lightbulb,
  Sparkles,
  Bot,
  Brain,
  Rocket,
  ArrowRight,
} from 'lucide-react'
import { MarketingLayout } from '@/components/layouts/marketing-layout'
import { LeadershipShowcase } from '@/components/sections/leadership-showcase'
import { PageHero } from '@/components/ui/page-hero'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { CTASection } from '@/components/ui/cta-section'
import { TrustBarSection } from '@/components/sections/trust-bar-section'
import { AccreditationBadges } from '@/components/ui/accreditation-badges'
import { SITE_CONFIG } from '@/constants/site'
import { JsonLd } from '@/components/seo/json-ld'
import { createPageMetadata } from '@/lib/seo'
import { getSiteUrl } from '@/lib/site-url'

export const metadata: Metadata = createPageMetadata({
  title: 'About Us — AI & Enterprise Software',
  description:
    'Indian technology company incorporated in August 2026 building DhruvaOS, ToolVines, enterprise LLM/RAG pipelines, AI agents, and cloud software.',
  path: '/about',
  ogTitle: 'About NeelStack — AI & Enterprise Software',
  ogDescription:
    'Indian technology company building DhruvaOS, ToolVines, enterprise LLM/RAG pipelines, autonomous AI agents, and custom cloud platforms.',
  twitterDescription:
    'Indian technology company building DhruvaOS, ToolVines, enterprise AI systems, and custom software.',
})

const VALUES = [
  { icon: Code, title: 'Engineering Excellence', description: 'We hold ourselves to the highest standards. Clean code, deterministic architecture, and maintainability are fundamental.' },
  { icon: Compass, title: 'Honesty & Transparency', description: 'We are direct about where our products are today and where we are going. Transparency with our users builds enduring trust.' },
  { icon: Hourglass, title: 'Long-term Thinking', description: 'We design software systems built to endure and evolve. We do not take shortcuts that compromise long-term architecture.' },
  { icon: Cpu, title: 'AI-First Innovation', description: 'We build systems that leverage artificial intelligence and autonomous agent workflows to simplify complex business operations.' },
  { icon: Shield, title: 'Security & Privacy by Design', description: 'Zero-retention data policies and strict security boundaries are engineered into our product architectures from day one.' },
  { icon: Terminal, title: 'Developer Craftsmanship', description: 'We maintain strict type systems, modular codebases, and robust automated build verification across all repositories.' },
  { icon: Activity, title: 'Performance by Default', description: 'Sub-second interactions, client-side WebAssembly compute, and low-latency architectures are our default baseline.' },
  { icon: Layers, title: 'Modular Architecture', description: 'Composable services, structured relational schemas, and decoupled agent protocols ensure our platforms scale smoothly.' },
  { icon: Lightbulb, title: 'Continuous R&D', description: 'We invest aggressively into frontier AI capabilities, autonomous multi-agent coordination, and Model Context Protocol (MCP) tooling.' },
]

const PRINCIPLES = [
  { title: 'Build for Maintainability', description: 'Write readable, self-documenting code. Any engineer should be able to reason through the system architecture immediately.' },
  { title: 'Simplicity Over Complexity', description: 'Avoid unnecessary abstractions. Engineer the cleanest, most reliable architecture that solves the problem decisively.' },
  { title: 'Value-Driven AI Integration', description: 'Deploy AI agents and models where they create genuine utility and intelligence, not superficial hype.' },
  { title: 'Privacy & Security First', description: 'Protect user and organization data through client-side processing, localized compute, and strict tenant boundaries.' },
  { title: 'Automate Relentlessly', description: 'Script and automate testing, build validation, and deployments to maintain high velocity and zero regressions.' },
  { title: 'Modular & Extensible', description: 'Build reusable packages, composable tools, and standardized protocols across every product layer.' },
]

const WHY_NEELSTACK = [
  { title: 'Frontier AI & Agentic Runtimes', description: 'We research and build autonomous multi-agent systems, Model Context Protocol (MCP) integrations, and contextual company intelligence.' },
  { title: 'Modern Engineering Stack', description: 'We build with Next.js App Router, TypeScript, Python FastAPI, WebAssembly, Docker, and PostgreSQL for speed, resilience, and reliability.' },
  { title: 'Product Discipline', description: 'We build and operate our own software products, giving us firsthand insight into real-world performance, usability, and scale.' },
  { title: 'Clear Product Roadmap', description: 'We focus our engineering on high-impact products across productivity, education operations, and enterprise AI orchestration.' },
]

const JOURNEY = [
  {
    name: 'DhruvaOS (dhruvaos.com) — Product Engineering & Platforms',
    status: 'launching',
    label: 'Education ERP · In QA & Pilot Access',
    detail: "NeelStack's flagship modular operating platform. The first vertical — EducationOS (School ERP) — is currently in QA verification and accepting early-access school pilots across admissions, fee ledgers, attendance, exams, and AI campus workflows. Future business verticals remain strictly on our planned modular roadmap.",
  },
  {
    name: 'ToolVines (toolvines.com) — Digital Products & Developer Tools',
    status: 'live',
    label: 'Live Platform',
    detail: 'Independent browser-native productivity and developer utilities platform built with Rust WebAssembly executing locally in browser memory with zero remote document retention.',
  },
  {
    name: 'Technology, AI & IT Talent Services',
    status: 'live',
    label: 'Active Commercial Engine',
    detail: 'Delivering custom software engineering, autonomous AI systems, cloud modernization, AI data operations & model evaluation, and IT contract staffing / recruitment partnerships.',
  },
  {
    name: 'Innovation, Applied R&D & Digital Capacity Building',
    status: 'dev',
    label: 'Gorakhpur & UP Hub · Active',
    detail: 'Conducting applied agentic AI R&D, student internships and fellowships, academic faculty workshops, institutional technology pilots, and Startup India / regional innovation initiatives.',
  },
]

export default function AboutPage() {
  return (
    <MarketingLayout>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'NeelStack Solutions Private Limited',
          url: getSiteUrl(),
          founder: [
            {
              '@type': 'Person',
              name: 'Shyam Sundar Chaurasiya',
              jobTitle: 'Founder & CEO',
            },
            {
              '@type': 'Person',
              name: 'Neelam Chaurasiya',
              jobTitle: 'Co-Founder & Business Operations Lead',
            },
          ],
          employee: [
            {
              '@type': 'Person',
              name: 'Pradeep Kumar Maurya',
              jobTitle: 'Marketing Lead',
            },
            {
              '@type': 'Person',
              name: 'Aman Singh',
              jobTitle: 'Senior Agentic AI & ML Developer',
            },
            {
              '@type': 'Person',
              name: 'Rakesh Kushwaha',
              jobTitle: 'Senior Systems Architect & Infrastructure Lead',
            },
            {
              '@type': 'Person',
              name: 'Shyam Singh',
              jobTitle: 'Senior Full-Stack Engineer & Frontend Lead',
            },
            {
              '@type': 'Person',
              name: 'Vishnu Chaurasiya',
              jobTitle: 'Senior Full-Stack Developer',
            },
          ],
        }}
      />

      <PageHero
        badge="About NeelStack Solutions"
        title="Building the Software and AI Systems of Tomorrow"
        description="NeelStack Solutions Private Limited is an AI engineering and custom software company incorporated in India in August 2026. We build LLM/RAG pipelines, autonomous AI agents, chatbot integrations, and modern digital platforms."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      />

      <TrustBarSection />
      <AccreditationBadges />

      {/* Corporate Philosophy & Vision */}
      <Section className="bg-card/40 backdrop-blur-sm border-t border-border/60">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary uppercase tracking-widest mb-3">
                  Our Mission &amp; Vision
                </span>
                <h2 className="font-heading text-3xl font-extrabold text-foreground md:text-4xl tracking-tight text-balance">
                  Empowering organizations with intelligent software and autonomous systems
                </h2>
              </div>
              
              <blockquote className="border-l-2 border-primary pl-5 py-2 space-y-1">
                <span className="font-heading text-xs font-bold text-primary uppercase tracking-wider block">Vision Statement</span>
                <p className="text-base sm:text-lg text-foreground leading-relaxed font-medium">
                  &ldquo;Build technology that allows organizations and founders to operate with greater intelligence, automation and speed.&rdquo;
                </p>
              </blockquote>

              <div className="p-5 sm:p-6 rounded-2xl border border-border/70 bg-card/70 space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-sm font-bold text-foreground uppercase tracking-wider">Long-Term Vision</h3>
                  <Link href="/whitepapers/ai-company-operating-system" className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
                    Whitepaper <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We build enterprise-grade AI solutions across the modern stack — deploying custom <strong>LLMs, high-accuracy RAG and GraphRAG pipelines, autonomous AI agents, LangChain/LangGraph orchestration, and Model Context Protocol (MCP) toolkits</strong> that automate high-stakes workflows alongside human teams.
                </p>
              </div>

              {/* Founding Story & Location */}
              <div className="p-5 sm:p-6 rounded-2xl border border-border/70 bg-card/40 space-y-2">
                <h3 className="font-heading text-xs font-bold text-muted-foreground uppercase tracking-wider">Four Connected Pillars · Gorakhpur HQ</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Incorporated on <strong className="text-foreground">31 August 2026</strong> in Gorakhpur, Uttar Pradesh ({SITE_CONFIG.legalName}), NeelStack operates across four reinforcing pillars: <strong className="text-foreground">Product Engineering &amp; Platforms</strong> (DhruvaOS), <strong className="text-foreground">Digital Products &amp; Developer Tools</strong> (ToolVines), <strong className="text-foreground">Technology, AI &amp; IT Talent Services</strong> (software, AI agents, cloud, AI data operations, and contract staffing), and <strong className="text-foreground">Innovation, Research &amp; Digital Capacity Building</strong>.
                </p>
              </div>

              {/* Workforce Delivery Model Transparency */}
              <div className="p-5 sm:p-6 rounded-2xl border border-blue-500/30 bg-blue-500/5 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                    Workforce &amp; Delivery Model
                  </h3>
                  <Link href="/partnerships" className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
                    Partnerships <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Our core engineering architecture, product leadership, and statutory operations are centralized in India. For global enterprises and system integrators requiring rapid elastic scale, we deploy pre-vetted senior contract engineers, dedicated full-stack pods, and specialized human-in-the-loop AI annotation teams backed by bilateral NDAs and 100% intellectual property assignment.
                </p>
              </div>
            </div>

            {/* Why NeelStack connected matrix */}
            <div className="lg:col-span-6 rounded-2xl border border-border/70 bg-card/60 divide-y divide-border/60 overflow-hidden">
              <div className="p-4 sm:p-5 bg-muted/30">
                <span className="text-xs font-mono font-bold text-primary uppercase tracking-wider block">
                  {"// The NeelStack Advantage"}
                </span>
                <h3 className="font-heading text-lg font-bold text-foreground mt-1">
                  Why Modern Businesses Build With Us
                </h3>
              </div>
              {WHY_NEELSTACK.map((item) => (
                <div
                  key={item.title}
                  className="p-5 space-y-1.5 hover:bg-muted/20 transition-colors"
                >
                  <h4 className="font-heading text-sm font-bold text-foreground">{item.title}</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Product Roadmap & Journey */}
      <Section>
        <Container>
          <div className="text-center mb-8">
            <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary uppercase tracking-widest mb-3">
              Product Roadmap
            </span>
            <h2 className="font-heading text-3xl font-extrabold text-foreground text-balance">
              Our Products &amp; Current Progress
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
              A transparent view of our live software, upcoming launches, and research initiatives.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-3">
            {JOURNEY.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-border/70 bg-card/60 hover:bg-card/90 hover:border-primary/40 backdrop-blur-sm p-5 sm:p-6 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2">
                  <h3 className="font-heading text-base font-bold text-foreground">{item.name}</h3>
                  <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold shrink-0 self-start sm:self-auto ${
                    item.status === 'live' ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' :
                    item.status === 'launching' ? 'border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400' :
                    item.status === 'dev' ? 'border-cyan-500/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400' :
                    'border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400'
                  }`}>
                    {item.label}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Leadership Showcase Section */}
      <LeadershipShowcase />

      {/* Engineering Principles (Numbered Editorial Guide) */}
      <Section className="bg-card/40 backdrop-blur-sm border-t border-border">
        <Container>
          <div className="text-center mb-8">
            <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary uppercase tracking-widest mb-3">
              How We Build
            </span>
            <h2 className="font-heading text-3xl font-extrabold text-foreground text-balance">
              Engineering Principles
            </h2>
            <p className="mt-2 text-sm text-muted-foreground max-w-lg mx-auto">
              The fundamental engineering axioms that guide our architecture and development practices.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {PRINCIPLES.map((principle, idx) => (
              <div
                key={principle.title}
                className="flex flex-col gap-2 rounded-2xl border border-border/70 bg-card/60 p-5 hover:border-primary/40 transition-all"
              >
                <span className="font-mono text-xs font-bold text-primary">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-heading text-sm sm:text-base font-bold text-foreground">{principle.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{principle.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Values section (Connected Editorial Values Directory) */}
      <Section>
        <Container>
          <div className="text-center mb-8">
            <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary uppercase tracking-widest mb-3">
              Core Values
            </span>
            <h2 className="font-heading text-3xl font-extrabold text-foreground text-balance">
              What We Stand For
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {VALUES.map((value) => {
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

      <CTASection />
    </MarketingLayout>
  )
}

