import { getSiteUrl } from '@/lib/site-url'
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import Link from 'next/link'
import { BookOpen, Mail, MessageCircle, Phone } from 'lucide-react'
import { MarketingLayout } from '@/components/layouts/marketing-layout'
import { PageHero } from '@/components/ui/page-hero'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { JsonLd } from '@/components/seo/json-ld'
import { SITE_CONFIG } from '@/constants/site'

export const metadata: Metadata = createPageMetadata({
  title: 'Support Center & Technical Assistance',
  description:
    'Get prompt technical assistance, platform documentation, pilot support, and enterprise SLA guidance from our India engineering team.',
  path: '/support',
  ogTitle: 'Support Center & Technical Assistance | NeelStack',
  ogDescription:
    'Prompt technical support, documentation, and SLA assistance from our engineering team.',
})

const SUPPORT_OPTIONS = [
  {
    icon: Mail,
    title: 'Email Support',
    description: 'Send us a detailed message and we will respond within 4 business hours.',
    action: { label: 'Email Support', href: `mailto:${SITE_CONFIG.email.support}` },
  },
  {
    icon: MessageCircle,
    title: 'Live Chat',
    description: 'For quick questions, reach us via email and mention \'Live Chat\' in the subject. We reply fast.',
    action: { label: 'Chat via Email', href: `mailto:${SITE_CONFIG.email.support}?subject=Live Chat Request` },
  },
  {
    icon: Phone,
    title: 'Enterprise SLA Desk',
    description: 'Enterprise retainer clients receive a dedicated engineering escalation channel governed by a signed SLA.',
    action: { label: 'Contact Sales', href: '/contact' },
    badge: 'Enterprise',
  },
  {
    icon: BookOpen,
    title: 'Architecture & Guides',
    description: 'Explore technical architecture briefings, technology standards, and integration references online.',
    action: { label: 'Browse Whitepapers', href: '/whitepapers' },
    badge: 'Technical Docs',
  },
]

export default function SupportPage() {
  const siteUrl = getSiteUrl()

  return (
    <MarketingLayout>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'NeelStack Support Center & Technical Assistance',
          description:
            'Technical support, product documentation requests, and enterprise SLA assistance from NeelStack Solutions.',
          url: `${siteUrl}/support`,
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
          { name: 'Support', path: '/support' },
        ])}
      />
      <PageHero
        badge="Support center"
        title="How Can We Help?"
        description="Our support team is here to help you get the most out of NeelStack products and services."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Support' }]}
      />

      <section className="py-8 sm:py-10 md:py-12" aria-labelledby="support-options-heading">
        <Container>
          <h2 id="support-options-heading" className="sr-only">Support options</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SUPPORT_OPTIONS.map((option) => {
              const Icon = option.icon
              return (
                <div
                  key={option.title}
                  className="flex flex-col gap-4 rounded-2xl border-2 border-border bg-card p-6 tactile-card-3d hover:border-primary/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                      <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                    </div>
                    {option.badge && (
                      <span className="rounded-full bg-muted border border-border px-2 py-0.5 text-xs font-medium text-muted-foreground">
                        {option.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="font-heading text-base font-semibold text-foreground">
                    {option.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    {option.description}
                  </p>
                  <Button asChild variant="3d-secondary" size="sm" className="w-full rounded-xl font-bold mt-2">
                    <Link href={option.action.href}>
                      {option.action.label}
                    </Link>
                  </Button>
                </div>
              )
            })}
          </div>

          {/* SLA info */}
          <div className="mt-8 sm:mt-10 rounded-2xl border-2 border-border bg-card p-6 sm:p-8 text-center tactile-card-3d">
            <h2 className="font-heading text-xl font-semibold text-foreground mb-3">
              Support Windows &amp; Enterprise SLAs
            </h2>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Standard engineering and product support operates Monday–Saturday, 9:00 AM–7:00 PM IST with a 1-business-day response guarantee. Dedicated priority incident SLAs and custom escalation channels are available under scoped Enterprise Retainer agreements.
            </p>
            <div className="mt-6 flex justify-center">
              <Button asChild variant="3d-yellow" size="lg" className="rounded-xl font-bold">
                <Link href="/contact">
                  Contact Enterprise Sales
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </MarketingLayout>
  )
}
