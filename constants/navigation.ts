import type { NavMenu } from '@/types'
import {
  Globe,
  Cpu,
  Bot,
  Cloud,
  Sparkles,
  Grid,
  Rocket,
  Info,
  Briefcase,
  FileText,
  Wrench,
  Users,
  Zap,
  RefreshCw,
  Layers,
  CheckCircle2,
  FileCheck,
  Handshake,
  Landmark,
  Brain,
} from 'lucide-react'

export const MAIN_NAV: NavMenu[] = [
  {
    label: 'Services',
    groups: [
      {
        label: 'Technology & AI Engineering',
        items: [
          {
            label: 'Custom Software & ERP',
            href: '/services/custom-software',
            description: 'Bespoke business platforms, internal portals & scalable backends',
            icon: Cpu,
          },
          {
            label: 'AI Engineering & Agents',
            href: '/services/ai-development',
            description: 'Multi-agent workflows, Model Context Protocol (MCP) & GraphRAG',
            icon: Bot,
          },
          {
            label: 'Legacy Modernization',
            href: '/services/legacy-modernisation',
            description: 'Phased monolith modernization with rollback safeguards',
            icon: RefreshCw,
          },
        ],
      },
      {
        label: 'Cloud, Data Ops & Institutions',
        items: [
          {
            label: 'Cloud Architecture & DevOps',
            href: '/services/devops-cloud',
            description: 'AWS multi-AZ architecture, containers & CI/CD automation',
            icon: Cloud,
          },
          {
            label: 'Gov & Institutional Solutions',
            href: '/government-solutions',
            description: 'Public portals, school digitization, grants & SI capabilities',
            icon: Landmark,
          },
          {
            label: 'All Engineering Services',
            href: '/services',
            description: 'Explore full catalog of 16 technology disciplines and capabilities',
            icon: Grid,
          },
        ],
      },
    ],
  },
  {
    label: 'Products',
    groups: [
      {
        label: 'Proprietary Software',
        items: [
          {
            label: 'DhruvaOS (Education ERP QA)',
            href: '/products/dhruvaos',
            description: 'One app for schools, shops and more. Launching now, 60 days free',
            icon: Zap,
          },
          {
            label: 'ToolVines (Live Platform)',
            href: '/products/toolvines',
            description: 'Client-side WebAssembly developer utilities & document tools',
            icon: Wrench,
          },
        ],
      },
      {
        label: 'Ecosystem & Access',
        items: [
          {
            label: 'All Products & Ecosystem',
            href: '/products',
            description: 'Explore our software platforms and institutional solutions',
            icon: Grid,
          },
          {
            label: 'Product Roadmap (2026–2030)',
            href: '/roadmap',
            description: 'Public staged milestones across EducationOS and ToolVines',
            icon: Layers,
          },
          {
            label: 'Start DhruvaOS Free Trial',
            href: '/contact?product=dhruvaos#contact-form',
            description: 'Book your onboarding slot for the 60-day free trial',
            icon: Sparkles,
          },
        ],
      },
    ],
  },
  {
    label: 'Workforce',
    groups: [
      {
        label: 'IT Staffing & Delivery',
        items: [
          {
            label: 'IT Recruitment & Staffing Hub',
            href: '/recruitment-staffing',
            description: 'Contract engineers, C2C/C2H hiring & technical recruitment',
            icon: Briefcase,
          },
          {
            label: 'Contract Software Developers',
            href: '/services/contract-engineering',
            description: 'Vetted engineers in Next.js, Python FastAPI, Java & DevOps',
            icon: Users,
          },
          {
            label: 'Dedicated Engineering Pods',
            href: '/services/dedicated-teams',
            description: 'Managed squads (3–8 specialists) with tech leads & QA',
            icon: Layers,
          },
          {
            label: 'Vendor & SI Subcontracting',
            href: '/partnerships',
            description: 'Delivery partnerships for system integrators & gov primes',
            icon: Handshake,
          },
        ],
      },
      {
        label: 'AI Data & Evaluation',
        items: [
          {
            label: 'AI Data Operations Hub',
            href: '/ai-data-operations',
            description: 'Pilot-calibrated annotation, RLHF & multilingual rubric QA',
            icon: FileCheck,
          },
          {
            label: 'AI Model Evaluation',
            href: '/services/ai-model-evaluation',
            description: 'Human-in-the-loop evaluation, RLHF ranking & benchmark suites',
            icon: CheckCircle2,
          },
        ],
      },
    ],
  },
  {
    label: 'Company',
    groups: [
      {
        label: 'Identity, Talent & Gov',
        items: [
          {
            label: 'About NeelStack',
            href: '/about',
            description: 'Company vision, four pillars, credentials & leadership team',
            icon: Info,
          },
          {
            label: 'Join Network & Careers',
            href: '/careers',
            description: 'Engineers, AI evaluators, recruiters & Gorakhpur fellowships',
            icon: Rocket,
          },
          {
            label: 'Research & Innovation',
            href: '/research-innovation',
            description: 'Applied AI R&D, whitepapers & capacity building in India',
            icon: Brain,
          },
          {
            label: 'Gov & Institutional Pathways',
            href: '/government-solutions',
            description: 'Startup grants, institutional portals & procurement alignment',
            icon: Landmark,
          },
        ],
      },
      {
        label: 'Architecture & Insights',
        items: [
          {
            label: 'Strategic Whitepaper',
            href: '/whitepapers/ai-company-operating-system',
            description: 'AI Company Operating System architecture v1.0',
            icon: FileText,
          },
          {
            label: 'Architecture Case Studies',
            href: '/case-studies',
            description: 'Reference system topologies & internal product studies',
            icon: Globe,
          },
          {
            label: 'Engineering Blog',
            href: '/blog',
            description: 'Technical articles, agent architectures & engineering notes',
            icon: FileText,
          },
        ],
      },
    ],
  },
  {
    label: 'Pricing',
    href: '/pricing',
  },
  {
    label: 'Contact',
    href: '/contact',
  },
]

export const FOOTER_NAV = {
  services: [
    { label: 'Custom Software & ERP', href: '/services/custom-software' },
    { label: 'AI Engineering & Agents', href: '/services/ai-development' },
    { label: 'Legacy Modernization', href: '/services/legacy-modernisation' },
    { label: 'Cloud Infrastructure & DevOps', href: '/services/devops-cloud' },
    { label: 'Web Applications & SaaS', href: '/services/web-applications' },
    { label: 'Gov & Institutional Solutions', href: '/government-solutions' },
    { label: 'All Services Directory', href: '/services' },
  ],
  workforce: [
    { label: 'IT Recruitment & Staffing', href: '/recruitment-staffing' },
    { label: 'Contract Software Developers', href: '/services/contract-engineering' },
    { label: 'Dedicated Engineering Pods', href: '/services/dedicated-teams' },
    { label: 'AI Data Operations Hub', href: '/ai-data-operations' },
    { label: 'AI Model Evaluation', href: '/services/ai-model-evaluation' },
    { label: 'Vendor Subcontracting', href: '/partnerships' },
    { label: 'Pricing & Retainers', href: '/pricing' },
  ],
  products: [
    { label: 'DhruvaOS (60 days free)', href: '/products/dhruvaos' },
    { label: 'ToolVines Overview', href: '/products/toolvines' },
    { label: 'ToolVines Live App', href: 'https://toolvines.com' },
    { label: 'All Products & Ecosystem', href: '/products' },
    { label: 'Public Product Roadmap', href: '/roadmap' },
    { label: 'Start DhruvaOS Free Trial', href: '/contact?product=dhruvaos#contact-form' },
  ],
  company: [
    { label: 'About NeelStack', href: '/about' },
    { label: 'Research & Innovation', href: '/research-innovation' },
    { label: 'Training & Internships', href: '/training' },
    { label: 'Strategic Whitepaper v1.0', href: '/whitepapers/ai-company-operating-system' },
    { label: 'Reference Case Studies', href: '/case-studies' },
    { label: 'Security & Compliance', href: '/security' },
    { label: 'Engineering Blog', href: '/blog' },
    { label: 'Join Network / Careers', href: '/careers' },
    { label: 'Contact Us', href: '/contact' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Refund Policy', href: '/refund-policy' },
    { label: 'Support Desk', href: '/support' },
    { label: 'Sitemap', href: '/sitemap.xml' },
  ],
}
