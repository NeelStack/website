import { getSiteUrl } from '@/lib/site-url'
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import { MarketingLayout } from '@/components/layouts/marketing-layout'
import { PageHero } from '@/components/ui/page-hero'
import { Container } from '@/components/ui/container'
import { QuoteForm } from '@/components/sections/quote-form'
import { JsonLd } from '@/components/seo/json-ld'

export const metadata: Metadata = createPageMetadata({
  title: 'Request a Project Quote',
  description:
    'Request a scoped software or AI project estimate in USD with local INR, EUR, GBP, or AED conversion. Expect an engineering response within 1 day.',
  path: '/request-quote',
  ogTitle: 'Request a Project Quote | NeelStack',
  ogDescription:
    'Get a comprehensive project estimate, technical specification, and development roadmap from NeelStack engineers.',
  twitterDescription:
    'Get a comprehensive project estimate, technical specification, and development roadmap.',
})

export default function RequestQuotePage() {
  const siteUrl = getSiteUrl()

  return (
    <MarketingLayout>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Request a Project Quote — NeelStack Solutions',
          description:
            'Submit your software or AI project requirements to receive a scoping proposal and milestone estimate within 1 business day.',
          url: `${siteUrl}/request-quote`,
          publisher: {
            '@type': 'Organization',
            name: 'NeelStack Solutions Private Limited',
            url: siteUrl,
          },
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Request a Quote', path: '/request-quote' },
        ])}
      />
      <PageHero
        badge="Global Software & AI Proposals • USD ($), EUR (€), GBP (£), AED, INR (₹)"
        title="Tell Us About Your Project"
        description="Submit your project brief below. Our senior architects evaluate scope, architecture, and timeline for enterprise clients and high-growth teams globally — delivering a detailed proposal within 1 business day."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Request a Quote' }]}
      />

      <section id="form" className="pt-2 pb-8 md:pt-4 md:pb-12 scroll-mt-24" aria-labelledby="quote-form-heading">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 id="quote-form-heading" className="sr-only">
              Project inquiry form
            </h2>
            <QuoteForm />
          </div>
        </Container>
      </section>
    </MarketingLayout>
  )
}
