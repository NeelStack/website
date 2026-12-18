import {
  FileText,
  Zap,
} from 'lucide-react'
import type { Product } from '@/types'

export const PRODUCT_META: Record<string, { deployedLabel?: string; targetLaunch?: string }> = {
  dhruvaos: {
    deployedLabel: 'Flagship Platform · Education ERP in QA & Pilot Access',
    targetLaunch: 'Pilot School Onboarding Open',
  },
  toolvines: {
    deployedLabel: 'Live Product · Independent WASM Utility Platform',
  },
}

export const PRODUCTS: Product[] = [
  {
    id: 'dhruvaos',
    name: 'DhruvaOS',
    tagline: 'Modular Institutional & Education Operating System — Education ERP in QA',
    description:
      "DhruvaOS is NeelStack's flagship modular platform. Its first vertical, EducationOS (School ERP), is actively in QA verification and accepting pilot educational institutions across admissions, fee reconciliation, attendance, exams, and tenant AI workflows before future planned vertical modules.",
    status: 'beta',
    icon: Zap,
    color: 'text-purple-500 dark:text-purple-400',
    bgColor: 'bg-purple-500/10',
    href: '/products/dhruvaos',
    features: [
      { label: 'EducationOS ERP in QA · Institutional pilot onboarding open' },
      { label: 'Automated fee reconciliation & GST-ready invoice ledgers' },
      { label: 'Academics, timetable constraint-solving & gradebooks' },
      { label: 'Multi-tenant Role-Based Portals & Mobile Apps' },
      { label: 'Planned future business verticals reserved strictly for roadmap' },
    ],
    category: 'Flagship Operating Platform',
  },
  {
    id: 'toolvines',
    name: 'ToolVines',
    tagline: 'Browser-Native Developer & Productivity Platform',
    description:
      'High-performance suite of client-side developer utilities, document formatters, cryptography engines, and media tools executing in-browser via Rust WebAssembly with zero remote document storage.',
    status: 'live',
    icon: FileText,
    color: 'text-blue-500 dark:text-blue-400',
    bgColor: 'bg-blue-500/10',
    href: '/products/toolvines',
    features: [
      { label: 'Client-side WebAssembly tools — PDF, Code, Cryptography & Media' },
      { label: 'In-browser local processing — Zero document data uploaded to servers' },
      { label: 'Offline PWA support — Full functionality cached locally' },
      { label: 'Air-gapped deployment ready for enterprise intranet environments' },
    ],
    category: 'Developer Platform (Live)',
  },
]

export const LIVE_PRODUCTS = PRODUCTS.filter((p) => p.status === 'live' || p.status === 'beta')
export const UPCOMING_PRODUCTS = PRODUCTS.filter((p) => p.status === 'in-development')
export const PLANNED_PRODUCTS = PRODUCTS.filter((p) => p.status === 'planned' || p.status === 'coming-soon')
