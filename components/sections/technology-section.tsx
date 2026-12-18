import { Container } from '@/components/ui/container'
import { Laptop, Server, Cloud, Bot } from 'lucide-react'

const TECH_LAYERS = [
  {
    id: 'frontend',
    title: 'Frontend & Mobile Experience',
    badge: 'Client Tier',
    icon: Laptop,
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'React Native', 'PWA'],
    capabilities: 'Fast SSR/SSG rendering, fluid animations, and cross-platform mobile fidelity.',
    accent: 'text-blue-500 dark:text-cyan-400',
    iconBg: 'bg-blue-500/10 border-blue-500/30 text-blue-500 dark:text-cyan-400',
    borderHover: 'hover:border-cyan-500/50',
  },
  {
    id: 'backend',
    title: 'Backend & Distributed Services',
    badge: 'Core Services',
    icon: Server,
    technologies: ['Node.js', 'Python / FastAPI', 'Go', 'REST APIs', 'gRPC', 'WebSockets'],
    capabilities: 'High-throughput microservices, robust authentication, and event pipelines.',
    accent: 'text-emerald-500 dark:text-emerald-400',
    iconBg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500 dark:text-emerald-400',
    borderHover: 'hover:border-emerald-500/50',
  },
  {
    id: 'cloud-devops',
    title: 'Cloud Infrastructure & DevOps',
    badge: 'Scale & Resilience',
    icon: Cloud,
    technologies: ['AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes', 'Terraform IaC', 'CI/CD'],
    capabilities: 'Multi-AZ deployment patterns, automated CI/CD pipelines, and monitored availability.',
    accent: 'text-amber-500 dark:text-amber-400',
    iconBg: 'bg-amber-500/10 border-amber-500/30 text-amber-500 dark:text-amber-400',
    borderHover: 'hover:border-amber-500/50',
  },
  {
    id: 'ai-data',
    title: 'AI, LLMs & Data Architecture',
    badge: 'Intelligent Tier',
    icon: Bot,
    technologies: ['OpenAI', 'Claude', 'Gemini', 'RAG Pipelines', 'PostgreSQL', 'Redis', 'pgvector'],
    capabilities: 'Autonomous task agents, semantic vector search, and partitioned databases.',
    accent: 'text-violet-500 dark:text-violet-400',
    iconBg: 'bg-violet-500/10 border-violet-500/30 text-violet-500 dark:text-violet-400',
    borderHover: 'hover:border-violet-500/50',
  },
]

export function TechnologySection() {
  return (
    <section id="technologies" className="py-10 sm:py-14 md:py-16 lg:py-20 relative overflow-hidden bg-transparent border-t border-border/60">
      <Container className="space-y-8 sm:space-y-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
          <span className="inline-block text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-3.5 py-1 rounded-full border border-primary/25">
            Technology Architecture
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground tracking-tight text-balance">
            Modern Stack. Enterprise Architecture.
          </h2>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            We select battle-tested, modern tools tailored to performance, maintainability, and scale.
          </p>
        </div>

        {/* 4 Connected Technology Layers in 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {TECH_LAYERS.map((layer) => {
            const Icon = layer.icon
            return (
              <div
                key={layer.id}
                className="group rounded-2xl border border-border/70 bg-card/70 dark:bg-[#0c1222]/70 hover:bg-card dark:hover:bg-[#0c1222] hover:border-primary/40 backdrop-blur-sm p-5 sm:p-6 space-y-4 transition-all duration-200 shadow-xs hover:shadow-md h-full flex flex-col justify-between"
              >
                <div className="space-y-3.5">
                  {/* Header: Icon + Title + Tier Badge */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary group-hover:scale-105 transition-transform shrink-0">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono font-semibold text-muted-foreground uppercase tracking-wider">
                          {layer.badge}
                        </span>
                        <h3 className="font-heading text-base font-bold text-foreground group-hover:text-primary transition-colors">
                          {layer.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Capabilities Summary */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {layer.capabilities}
                  </p>

                  {/* Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {layer.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium text-foreground/85 bg-muted/50 dark:bg-white/[0.04] px-2.5 py-0.5 rounded-md border border-border/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
