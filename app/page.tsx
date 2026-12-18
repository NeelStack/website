import type { Metadata } from 'next'
import { MarketingLayout } from '@/components/layouts/marketing-layout'
import { HeroSection } from '@/components/sections/hero-section'
import { TrustStripSection } from '@/components/sections/telemetry-proof-bar'
import { CompanyPillarsSection } from '@/components/sections/company-pillars-section'
import { ServicesOverviewSection } from '@/components/sections/services-overview-section'
import { BusinessProblemsSection } from '@/components/sections/business-problems-section'
import { IndustriesOverviewSection } from '@/components/sections/industries-overview-section'
import { WhyUsSection } from '@/components/sections/why-us-section'
import { DhruvaOSShowcaseSection } from '@/components/sections/dhruvaos-showcase-section'
import { TechnologySection } from '@/components/sections/technology-section'
import { FreeConsultationCTA } from '@/components/sections/free-consultation-cta'
import { JsonLd } from '@/components/seo/json-ld'
import { getSiteUrl } from '@/lib/site-url'
import { SITE_CONFIG } from '@/constants/site'

export const metadata: Metadata = {
  title: {
    absolute: 'NeelStack | Technology. Products. Intelligence.',
  },
  description:
    'Indian technology company building proprietary platforms (DhruvaOS, ToolVines), enterprise AI systems, cloud engineering, AI data ops, and contract IT staffing.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'NeelStack',
    title: 'NeelStack | Technology. Products. Intelligence.',
    description:
      'Indian technology company building proprietary platforms (DhruvaOS, ToolVines), enterprise AI systems, cloud engineering, AI data ops, and contract IT staffing.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'NeelStack | Technology. Products. Intelligence.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NeelStack | Technology. Products. Intelligence.',
    description:
      'Indian technology company building proprietary platforms (DhruvaOS, ToolVines), enterprise AI systems, cloud engineering, AI data ops, and contract IT staffing.',
    images: ['/twitter-image'],
  },
  keywords: [
    'NeelStack Solutions',
    'Technology Products Intelligence',
    'DhruvaOS school operating system',
    'ToolVines developer tools',
    'AI engineering company India',
    'LLM RAG AI agent development',
    'IT contract staffing India',
    'AI data operations annotation',
    'Custom software development Gorakhpur',
    'Enterprise AI solutions',
  ],
  alternates: {
    canonical: '/',
  },
}

export default function HomePage() {
  return (
    <MarketingLayout>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'NeelStack Solutions',
          alternateName: ['NeelStack', 'NeelStack AI', 'NeelStack Technologies'],
          url: getSiteUrl(),
          description:
            'NeelStack Solutions is an AI-native software engineering company building proprietary products, custom enterprise applications, legacy modernization, and specialist engineering workforce pods.',
          publisher: {
            '@type': 'Organization',
            name: SITE_CONFIG.legalName,
            url: getSiteUrl(),
            legalName: SITE_CONFIG.legalName,
            sameAs: Object.values(SITE_CONFIG.social),
            founder: [
              {
                '@type': 'Person',
                name: 'Shyam Sundar Chaurasiya',
                jobTitle: 'Founder & CEO',
              },
              {
                '@type': 'Person',
                name: 'Neelam Chaurasiya',
                jobTitle: 'Co-founder & Business Operations',
              },
            ],
            address: {
              '@type': 'PostalAddress',
              addressLocality: SITE_CONFIG.address.city,
              addressRegion: SITE_CONFIG.address.state,
              postalCode: SITE_CONFIG.address.postalCode,
              addressCountry: 'IN',
            },
          },
        }}
      />
      {/* 1. Hero: Technology. Products. Intelligence. */}
      <HeroSection />

      {/* 2. Trust Strip: 4 Pillars + Verifiable Statutory Credentials */}
      <TrustStripSection />

      {/* 3. Company Blueprint: Four Connected Business Pillars & Buyer Pathways */}
      <CompanyPillarsSection />

      {/* 4. Services: Core Software, AI, Staffing & Data Operations */}
      <ServicesOverviewSection />

      {/* 4. Business Problems: Interactive Challenge-Solution Architecture */}
      <BusinessProblemsSection />

      {/* 5. Industries: 6 balanced domain verticals */}
      <IndustriesOverviewSection />

      {/* 6. Why NeelStack: 3 High-Impact Value Pillars */}
      <WhyUsSection />

      {/* 7. Products & Platforms: DhruvaOS Flagship Showcase + ToolVines Companion Bar */}
      <DhruvaOSShowcaseSection />

      {/* 8. Technology: Connected 4-tier technology architecture */}
      <TechnologySection />

      {/* 9. CTA: Outcome-driven final conversion banner */}
      <FreeConsultationCTA />
    </MarketingLayout>
  )
}
