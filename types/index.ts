import type { LucideIcon } from 'lucide-react'

// ─────────────────────────────────────────────
// Navigation
// ─────────────────────────────────────────────

export interface NavItem {
  label: string
  href: string
  description?: string
  icon?: LucideIcon
  badge?: string
  isExternal?: boolean
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

export interface NavMenu {
  label: string
  href?: string
  badge?: string
  isExternal?: boolean
  groups?: NavGroup[]
  items?: NavItem[]
}

// ─────────────────────────────────────────────
// Products
// ─────────────────────────────────────────────

export type ProductStatus = 'live' | 'beta' | 'coming-soon' | 'in-development' | 'planned'

export interface ProductFeature {
  label: string
}

export interface Product {
  id: string
  name: string
  tagline: string
  description: string
  status: ProductStatus
  icon: LucideIcon
  color: string          // Tailwind color class (e.g. "text-blue-400")
  bgColor: string        // Tailwind bg class (e.g. "bg-blue-500/10")
  href: string
  features: ProductFeature[]
  category: string
  disclaimer?: string
}

// ─────────────────────────────────────────────
// Services
// ─────────────────────────────────────────────

export interface ServiceTechGroup {
  label: string
  items: string[]
}

export interface ServiceProcessStep {
  step: number
  title: string
  description: string
}

export interface ServiceFAQ {
  question: string
  answer: string
}

export interface ServiceKeyCapability {
  title: string
  desc: string
}

export interface Service {
  id: string
  name: string
  /** Optional concise <= 24 char service name for matrix SEO titles */
  shortName?: string
  description: string
  icon: LucideIcon
  color: string
  bgColor: string
  href: string
  highlights: string[]
  category: string
  /** Badge or technical milestone tag */
  badge?: string
  /** Short compelling value proposition */
  tagline?: string
  /** Structured key capabilities matrix */
  keyCapabilities?: ServiceKeyCapability[]
  /** Core SLA or latency guarantee */
  slaMetric?: string
  /** Typical project delivery turnaround */
  turnaround?: string
  /** Grouped technology stacks shown on the service detail page */
  techStack?: ServiceTechGroup[]
  /** 4-step delivery process specific to this service */
  processSteps?: ServiceProcessStep[]
  /** What the client receives on project completion */
  deliverables?: string[]
  /** Service-specific FAQs */
  faqs?: ServiceFAQ[]
}

// ─────────────────────────────────────────────
// Industries
// ─────────────────────────────────────────────

export interface Industry {
  id: string
  name: string
  /** Optional concise <= 20 char industry name for matrix SEO titles */
  shortName?: string
  description: string
  icon: LucideIcon
  color: string
  bgColor: string
  href: string
  solutions: string[]
}

// ─────────────────────────────────────────────
// Portfolio & Case Studies
// ─────────────────────────────────────────────

export type ProjectStatus = 'live' | 'in-progress' | 'coming-soon'

export interface Project {
  id: string
  name: string
  client?: string
  description: string
  status: ProjectStatus
  category: string
  tags: string[]
  image?: string
  href: string
  year?: string
}

export interface CaseStudy {
  id: string
  title: string
  client: string
  industry: string
  challenge: string
  solution: string
  results: CaseStudyResult[]
  technologies: string[]
  image?: string
  href: string
}

export interface CaseStudyResult {
  metric: string
  value: string
  description?: string
}

// ─────────────────────────────────────────────
// Blog
// ─────────────────────────────────────────────

export interface BlogPost {
  id: string
  slug: string
  title: string
  /** Concise <= 48 char SERP title so rendered <title> stays <= 60 chars */
  seoTitle?: string
  excerpt: string
  content?: string
  category: string
  tags: string[]
  author: BlogAuthor
  publishedAt: string
  readTime: string
  image?: string
  href: string
  featured?: boolean
  relatedLinks?: Array<{ label: string; href: string }>
}

export interface BlogAuthor {
  name: string
  avatar?: string
  role: string
}

// ─────────────────────────────────────────────
// Testimonials
// ─────────────────────────────────────────────

export interface Testimonial {
  id: string
  quote: string
  author: string
  role: string
  company: string
  avatar?: string
  rating?: number
}

// ─────────────────────────────────────────────
// Stats
// ─────────────────────────────────────────────

export interface Stat {
  label: string
  value: string
  suffix?: string
  description?: string
}

// ─────────────────────────────────────────────
// FAQ
// ─────────────────────────────────────────────

export interface FAQItem {
  question: string
  answer: string
  category?: string
}

// ─────────────────────────────────────────────
// Pricing
// ─────────────────────────────────────────────

export type PricingTier = 'starter' | 'professional' | 'enterprise'

export interface PricingFeature {
  label: string
  included: boolean
  note?: string
}

export interface PricingPlan {
  id: PricingTier
  name: string
  description: string
  price?: string
  priceSuffix?: string
  isPopular?: boolean
  features: PricingFeature[]
  ctaLabel: string
  ctaHref: string
}

// ─────────────────────────────────────────────
// Technology
// ─────────────────────────────────────────────

export interface Technology {
  name: string
  category: string
  logo?: string
}

export interface TechCategory {
  name: string
  technologies: Technology[]
}

// ─────────────────────────────────────────────
// Process / Timeline
// ─────────────────────────────────────────────

export interface ProcessStep {
  step: number
  title: string
  description: string
  icon: LucideIcon
}

// ─────────────────────────────────────────────
// Careers
// ─────────────────────────────────────────────

export type JobType = 'full-time' | 'part-time' | 'contract' | 'internship'
export type JobMode = 'remote' | 'hybrid' | 'on-site'

export interface Job {
  id: string
  title: string
  department: string
  location: string
  type: JobType
  mode: JobMode
  experience: string
  description: string
  href: string
  postedAt: string
}

// ─────────────────────────────────────────────
// Contact
// ─────────────────────────────────────────────

export interface ContactInfo {
  type: 'email' | 'phone' | 'address' | 'hours'
  label: string
  value: string
  href?: string
  icon: LucideIcon
}

// ─────────────────────────────────────────────
// Shared
// ─────────────────────────────────────────────

export interface BreadcrumbItem {
  label: string
  href?: string
}

export interface PageMeta {
  title: string
  description: string
  breadcrumbs?: BreadcrumbItem[]
}
