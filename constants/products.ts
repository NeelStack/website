import {
  FileText,
  Zap,
} from 'lucide-react'
import type { Product } from '@/types'

export const PRODUCT_META: Record<string, { deployedLabel?: string; targetLaunch?: string }> = {
  dhruvaos: {
    deployedLabel: 'Flagship Platform · Launching January 2027 · 60 days free',
    targetLaunch: 'Onboarding starts the week of 4 January 2027',
  },
  toolvines: {
    deployedLabel: 'Live Product · Independent WASM Utility Platform',
  },
}

export const PRODUCTS: Product[] = [
  {
    id: 'dhruvaos',
    name: 'DhruvaOS',
    tagline: 'One app for schools, coaching centres, shops and other businesses',
    description:
      "DhruvaOS is NeelStack's flagship platform: one app in which schools, coaching centres, shops, restaurants, clinics and other businesses run their daily work, from admissions and fees to billing, stock, GST and Tally files, with their own website and shop. Launching in January 2027 with a 60-day free trial.",
    status: 'live',
    icon: Zap,
    color: 'text-purple-500 dark:text-purple-400',
    bgColor: 'bg-purple-500/10',
    href: '/products/dhruvaos',
    features: [
      { label: '60-day free trial, no card · launch price until 31 January 2027' },
      { label: 'Fees by UPI, billing, stock, GST lists and Tally files' },
      { label: 'Admissions, attendance, marks, timetable and homework' },
      { label: 'Staff logins with their own rights, on phone and computer' },
      { label: 'Own website, online shop or booking page included' },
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
