'use client'

import { useState } from 'react'
import {
  Activity,
  BookOpen,
  Bot,
  CalendarCheck,
  CheckCircle2,
  Cloud,
  Database,
  GraduationCap,
  IndianRupee,
  Layers,
  Lock,
  Network,
  Server,
  Shield,
  Users,
} from 'lucide-react'

const PREVIEW_TABS = [
  { id: 'ui-preview', label: 'EducationOS UI Preview' },
  { id: 'architecture', label: 'Cloud Architecture' },
] as const

const MOCK_MODULES = [
  { label: 'Admissions', metric: 'QA Verified', icon: Users, color: 'text-blue-600 dark:text-blue-400' },
  { label: 'Fee Ledger', metric: 'GST / Receipts', icon: IndianRupee, color: 'text-emerald-600 dark:text-emerald-400' },
  { label: 'Attendance', metric: 'Daily Register', icon: CalendarCheck, color: 'text-amber-600 dark:text-amber-400' },
  { label: 'Exams & CBSE', metric: 'Report Cards', icon: BookOpen, color: 'text-violet-600 dark:text-violet-400' },
]

export function DhruvaOSPreviewWindow() {
  const [activeTab, setActiveTab] = useState<'ui-preview' | 'architecture'>('ui-preview')

  return (
    <div className="lg:col-span-7 relative">
      <div className="absolute -inset-1 bg-gradient-to-r from-violet-600/30 to-blue-600/30 rounded-2xl blur-xl opacity-60 pointer-events-none" />

      <div className="relative rounded-2xl border-2 border-slate-200/90 dark:border-violet-500/30 bg-slate-100/90 dark:bg-[#07040f] overflow-hidden shadow-xl dark:shadow-2xl">
        {/* Title & Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-200/70 dark:bg-[#0e091e] border-b border-slate-200 dark:border-violet-500/20 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <div className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          </div>

          <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-slate-700 dark:text-violet-200 bg-white dark:bg-violet-950/70 px-3 py-0.5 rounded-md border border-slate-200 dark:border-violet-500/25 shadow-2xs">
            <Lock className="h-3 w-3 text-violet-500 dark:text-violet-400" />
            <span>https://dhruvaos.com</span>
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-slate-300/60 dark:bg-white/5 p-0.5">
            {PREVIEW_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-2 py-1 rounded-md text-[10px] font-mono font-bold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-background text-foreground shadow-2xs'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'ui-preview' ? (
          /* Interactive QA Workspace Preview */
          <div className="p-4 sm:p-5 space-y-3.5 bg-slate-50/95 dark:bg-gradient-to-b dark:from-[#0e081e] dark:via-[#090514] dark:to-[#06030c] text-foreground dark:text-white">
            {/* Workspace Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-violet-200 dark:border-violet-500/30 bg-white dark:bg-white/[0.04] px-3.5 py-2.5 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-500/15 text-violet-600 dark:text-violet-300">
                  <GraduationCap className="h-4 w-4" />
                </div>
                <div>
                  <span className="font-heading text-xs font-bold block text-slate-900 dark:text-white">
                    DhruvaOS · EducationOS Console (Illustrative QA Preview)
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                    Stage: Education ERP QA Testing · Tenant-Isolated Schema · DPDPA 2023 Controls
                  </span>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25">
                QA Build · Mock Sample
              </span>
            </div>

            {/* Simulated Multi-Role Console */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              {/* Left Sidebar Nav Mock */}
              <div className="sm:col-span-4 rounded-xl border border-slate-200/90 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-3 space-y-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground block px-1">
                  Core Campus Suites
                </span>
                <div className="space-y-1">
                  {[
                    { name: 'Campus Overview', active: true },
                    { name: 'Student Lifecycle (SIS)', active: false },
                    { name: 'Fee Ledger & Reconciliation', active: false },
                    { name: 'Attendance & Transport', active: false },
                    { name: 'Timetable Constraint AI', active: false },
                    { name: 'Parent / Teacher Portals', active: false },
                  ].map((nav) => (
                    <div
                      key={nav.name}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium flex items-center justify-between ${
                        nav.active
                          ? 'bg-violet-500/15 text-violet-700 dark:text-violet-300 font-bold border border-violet-500/25'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <span className="truncate">{nav.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Workspace Panel Mock */}
              <div className="sm:col-span-8 space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  {MOCK_MODULES.map((mod) => {
                    const ModIcon = mod.icon
                    return (
                      <div
                        key={mod.label}
                        className="rounded-xl border border-slate-200/90 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-2.5 space-y-1 shadow-2xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-slate-900 dark:text-white">
                            {mod.label}
                          </span>
                          <ModIcon className={`h-3.5 w-3.5 ${mod.color}`} />
                        </div>
                        <span className="text-[10px] font-mono text-muted-foreground block">
                          {mod.metric}
                        </span>
                      </div>
                    )
                  })}
                </div>

                {/* AI Workflow Panel Mock */}
                <div className="rounded-xl border border-cyan-200 dark:border-cyan-500/25 bg-cyan-50/70 dark:bg-cyan-950/20 p-3 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-cyan-800 dark:text-cyan-300">
                      <Bot className="h-3.5 w-3.5" />
                      AI Timetable &amp; Academic Workflow Copilot
                    </span>
                    <span className="text-[10px] font-mono text-cyan-700 dark:text-cyan-400">
                      Human-Approval Gated
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    Generates conflict-checked period matrices, drafts bilingual parent circulars, and maintains cryptographic audit logs per institution.
                  </p>
                </div>

                {/* Roadmap Discipline Footer */}
                <div className="rounded-lg border border-dashed border-border bg-muted/30 px-3 py-2 flex items-center justify-between text-[10px] font-mono text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Layers className="h-3 w-3 text-violet-500" />
                    Current Active Vertical: EducationOS (QA)
                  </span>
                  <span>Future Verticals: Modular Roadmap Only</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Layer-by-Layer Production Architecture Blueprint */
          <div className="p-4 sm:p-5 space-y-3 bg-slate-50/90 dark:bg-gradient-to-b dark:from-[#0e081e] dark:via-[#090514] dark:to-[#06030c] text-foreground dark:text-white">
            {/* Layer 1: Edge & Ingress Tier */}
            <div className="rounded-xl border border-violet-200 dark:border-violet-500/30 bg-violet-50/70 dark:bg-violet-500/10 p-3 flex items-center justify-between gap-3 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-500/15 dark:bg-violet-500/20 text-violet-600 dark:text-violet-300">
                  <Network className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-heading text-xs font-bold text-slate-900 dark:text-white">Edge Security &amp; Ingress</span>
                    <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-300 dark:border-emerald-500/30 font-semibold">
                      WAF + TLS 1.3
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 font-mono">
                    AWS WAF · CloudFront CDN · Application Load Balancer
                  </p>
                </div>
              </div>
            </div>

            {/* Layer 2: Identity & Security Tier */}
            <div className="rounded-xl border border-slate-200/90 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-2.5 flex items-center justify-between gap-3 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/15 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-300">
                  <Shield className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-heading text-xs font-bold text-slate-900 dark:text-white">Zitadel IAM &amp; Multi-Tenant Auth</span>
                    <span className="text-[11px] font-mono text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/60 px-1.5 py-0.2 rounded border border-cyan-200 dark:border-cyan-500/30 font-semibold">
                      SSO &amp; RBAC
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                    Role-Based Access Control · MFA / Passkeys · Tenant Isolation
                  </p>
                </div>
              </div>
            </div>

            {/* Layer 3: Application & AI Services */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-2">
              <div className="rounded-lg border border-slate-200/90 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-2.5 space-y-1 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-xs font-bold text-cyan-700 dark:text-cyan-300">Core Engine</span>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">FastAPI</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                  Admissions, Student SIS, Fee Engine, Attendance &amp; Exams
                </p>
              </div>

              <div className="rounded-lg border border-slate-200/90 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-2.5 space-y-1 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-xs font-bold text-violet-700 dark:text-violet-300">AI Campus Engine</span>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">GenAI &amp; RAG</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                  Intelligent Query Assistant, Document AI &amp; Automated Insights
                </p>
              </div>

              <div className="rounded-lg border border-slate-200/90 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-2.5 space-y-1 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-xs font-bold text-emerald-700 dark:text-emerald-300">Web Portals</span>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">Next.js 16</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                  School Administration, Faculty, Students &amp; Parent Portals
                </p>
              </div>

              <div className="rounded-lg border border-slate-200/90 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-2.5 space-y-1 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-xs font-bold text-amber-700 dark:text-amber-300">Admin Control Plane</span>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">Governance</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                  Multi-School Onboarding, Licensing &amp; Audit Logging
                </p>
              </div>
            </div>

            {/* Layer 4: Isolated Data & Storage Tier */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-2">
              <div className="rounded-lg border border-slate-200/90 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-2.5 flex items-center gap-2.5 shadow-2xs">
                <Database className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <div className="min-w-0">
                  <span className="font-heading text-xs font-bold text-slate-900 dark:text-slate-200 block truncate">PostgreSQL 16 (RLS)</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">pgvector · Shared Schema RLS · Encrypted</span>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200/90 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-2.5 flex items-center gap-2.5 shadow-2xs">
                <Server className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0" />
                <div className="min-w-0">
                  <span className="font-heading text-xs font-bold text-slate-900 dark:text-slate-200 block truncate">Redis 7 &amp; Celery Workers</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">Async Queue · Cache · TLS &amp; AUTH</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-400 font-mono">
              <span className="flex items-center gap-1 text-slate-700 dark:text-slate-300 font-semibold">
                <Cloud className="h-3 w-3 text-amber-500 dark:text-amber-400" />
                AWS Cloud Architecture
              </span>
              <span className="flex items-center gap-1 text-slate-700 dark:text-slate-300 font-semibold">
                <Activity className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                EducationOS QA Build
              </span>
              <span className="flex items-center gap-1 text-slate-700 dark:text-slate-300 font-semibold">
                <CheckCircle2 className="h-3 w-3 text-violet-600 dark:text-violet-400" />
                Encrypted S3 Backups
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
