import Link from 'next/link'
import {
  Award,
  Bot,
  Building2,
  Code2,
  FileCheck2,
  GraduationCap,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import { Container } from '@/components/ui/container'

const CAPABILITY_ITEMS = [
  { label: 'Proprietary Platforms (DhruvaOS)', href: '/products/dhruvaos', icon: GraduationCap },
  { label: 'Digital Tools (ToolVines)', href: '/products/toolvines', icon: Wrench },
  { label: 'Software, AI & IT Staffing', href: '/services', icon: Code2 },
  { label: 'Gov, R&D & Capacity Building', href: '/government-solutions', icon: Bot },
]

const TRUST_ITEMS = [
  { label: 'MCA · U62011UP2026PTC250857', icon: Building2 },
  { label: 'Startup India · DIPP278202', icon: Award },
  { label: 'MSME · UDYAM-UP-32-0131171', icon: ShieldCheck },
  { label: 'GST Verified · Gorakhpur, UP', icon: FileCheck2 },
]

export function TrustStripSection() {
  return (
    <section
      id="trust-strip"
      aria-label="NeelStack four strategic pillars and statutory credentials"
      className="relative overflow-hidden border-y border-border/70 bg-card/60 dark:bg-[#070d1e]/80 backdrop-blur-md py-4 sm:py-6 z-20 scroll-mt-16"
    >
      {/* Top gradient line */}
      <div
        className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent"
        aria-hidden="true"
      />

      <Container>
        <div className="flex flex-col gap-3.5 sm:gap-4">
          {/* 4 Pillars Quick Strip */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {CAPABILITY_ITEMS.map(({ label, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200/90 dark:border-white/10 bg-background/90 dark:bg-card/80 hover:border-primary/50 text-xs font-bold text-slate-900 dark:text-slate-100 shadow-2xs transition-colors"
              >
                <Icon className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>{label}</span>
              </Link>
            ))}
          </div>

          {/* Divider */}
          <div className="h-px bg-border/40 max-w-sm mx-auto w-full" aria-hidden="true" />

          {/* Verifiable Statutory Credentials Row */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
            {TRUST_ITEMS.map(({ label, icon: Icon }) => (
              <Link
                key={label}
                href="/about#credentials"
                className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono font-bold text-slate-700 dark:text-slate-300 hover:text-primary transition-colors"
              >
                <Icon className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
