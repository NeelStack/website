import type { Metadata } from 'next'
import {
  BadgeIndianRupee,
  Bot,
  FileSpreadsheet,
  Globe,
  Languages,
  MessageCircle,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { MarketingLayout } from '@/components/layouts/marketing-layout'
import { Container } from '@/components/ui/container'
import { FAQAccordion } from '@/components/ui/faq-accordion'
import { Breadcrumb } from '@/components/navigation/breadcrumb'
import { JsonLd } from '@/components/seo/json-ld'
import { createPageMetadata } from '@/lib/seo'
import { getSiteUrl } from '@/lib/site-url'
import {
  DhruvaOSBeforeAfter,
  DhruvaOSBusinessTypes,
  DhruvaOSLaunchCta,
  DhruvaOSLaunchHero,
  DhruvaOSOfferPlans,
  DhruvaOSOnboardingSteps,
} from '@/components/sections/dhruvaos-launch-sections'
import { DHRUVAOS_LAUNCH } from '@/constants/dhruvaos-launch'

export const metadata: Metadata = createPageMetadata({
  title: 'DhruvaOS: one app for your school, coaching centre or shop',
  description: `DhruvaOS runs schools, coaching centres, shops, restaurants, clinics and more in one app. ${DHRUVAOS_LAUNCH.trialDays} days free, no card. Launch price until ${DHRUVAOS_LAUNCH.offerUntil}.`,
  path: '/products/dhruvaos',
  ogTitle: `DhruvaOS launch: ${DHRUVAOS_LAUNCH.trialDays} days free | NeelStack`,
  ogDescription:
    'Admissions and fees, billing and stock, GST and Tally files, a website and a shop, on phone and computer. Built by NeelStack in India.',
  keywords: [
    'DhruvaOS',
    'School ERP India',
    'School management software',
    'Coaching centre software',
    'Billing software for shops',
    'GST billing and Tally export',
    'Restaurant billing software',
    'NeelStack',
  ],
})

const INCLUDED = [
  { title: 'Staff and salaries', body: 'Logins with their own rights, attendance, salary slips and branches.', icon: Users },
  { title: 'Fees and payments', body: 'UPI fees without charges, online payments, reminders before a due date.', icon: BadgeIndianRupee },
  { title: 'GST and Tally', body: 'GST lists and files that your accountant reads into Tally.', icon: FileSpreadsheet },
  { title: 'Website and shop', body: 'Your own website, online shop or booking page, in seven designs.', icon: Globe },
  { title: 'WhatsApp and email', body: 'Messages to families and customers who agreed to get them.', icon: MessageCircle },
  { title: 'AI assistant', body: 'Drafts notices, messages and descriptions, and makes quiz questions from a topic.', icon: Bot },
  { title: 'Your languages', body: 'Choose the languages of your business; your texts are translated and kept.', icon: Languages },
  { title: 'Businesses kept apart', body: 'Every business sees only its own data. Our team looks in only when you allow it.', icon: ShieldCheck },
] as const

const FAQ_ITEMS = [
  {
    question: 'How does the free trial work?',
    answer: `Every business starts with ${DHRUVAOS_LAUNCH.trialDays} days of the full Standard plan, with no card. After the trial you can still read your data, and you pay only if you want to keep working in DhruvaOS.`,
  },
  {
    question: 'What does it cost after the trial?',
    answer: `Businesses that join by ${DHRUVAOS_LAUNCH.offerUntil} pay a launch price for the first year: ₹3,588 for shops and other businesses (₹299 a month) and ₹11,988 for schools and coaching centres (₹999 a month), paid for the year at once, ${DHRUVAOS_LAUNCH.gst}. After that the usual yearly price applies.`,
  },
  {
    question: 'When can we start?',
    answer: `${DHRUVAOS_LAUNCH.onboarding} Book a slot with the form and we call you back within one working day.`,
  },
  {
    question: 'Can you bring in our existing data?',
    answer: 'Yes. We help you bring in lists of students, staff, products and customers, and data from programs such as Shopify, WooCommerce or WordPress. Old bills and debts stay in your old program.',
  },
  {
    question: 'Does it work on a phone?',
    answer: 'Yes. DhruvaOS works in the browser of any phone, tablet or computer, and families and customers get their own pages on their phone. An Android app is on the way.',
  },
  {
    question: 'Can one owner run several businesses?',
    answer: 'Yes. One owner can run a school and a shop, or several branches, with one sign-in, and move from one to the other.',
  },
  {
    question: 'We are a large group of schools or a big company. Is there a plan for us?',
    answer: 'Yes. For several schools, many branches or a large company we agree the limits and the price with you. Write to us with the form.',
  },
]

export default function DhruvaOSPage() {
  return (
    <MarketingLayout>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'DhruvaOS',
          operatingSystem: 'Web',
          applicationCategory: 'BusinessApplication',
          description:
            'One app for schools, coaching centres, shops, restaurants, clinics and other businesses: admissions and fees, billing and stock, GST and Tally files, a website and a shop.',
          offers: [
            {
              '@type': 'Offer',
              name: `${DHRUVAOS_LAUNCH.trialDays}-day free trial`,
              price: '0',
              priceCurrency: 'INR',
            },
            ...DHRUVAOS_LAUNCH.plans.map((plan) => ({
              '@type': 'Offer',
              name: `${plan.name}: launch price, first year`,
              price: String(plan.launchYearly),
              priceCurrency: 'INR',
              priceValidUntil: DHRUVAOS_LAUNCH.offerUntilIso,
            })),
          ],
          provider: {
            '@type': 'Organization',
            name: 'NeelStack Solutions Private Limited',
            url: getSiteUrl(),
          },
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: getSiteUrl() },
            { '@type': 'ListItem', position: 2, name: 'Products', item: `${getSiteUrl()}/products` },
            { '@type': 'ListItem', position: 3, name: 'DhruvaOS', item: `${getSiteUrl()}/products/dhruvaos` },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQ_ITEMS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        }}
      />

      <div className="bg-[#05060f]">
        <Container className="pt-5">
          <Breadcrumb
            className="[&_a]:text-slate-400 [&_a:hover]:text-white [&_li]:text-slate-400"
            items={[{ label: 'Home', href: '/' }, { label: 'Products', href: '/products' }, { label: 'DhruvaOS' }]}
          />
        </Container>
      </div>

      <DhruvaOSLaunchHero />

      <DhruvaOSBusinessTypes />

      <DhruvaOSBeforeAfter />

      <section className="py-14 sm:py-20" aria-labelledby="dhruvaos-included-heading">
        <Container size="lg" className="space-y-10">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-primary">Included in every plan</p>
            <h2 id="dhruvaos-included-heading" className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Everything your office needs
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INCLUDED.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-heading text-base font-bold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              )
            })}
          </div>
        </Container>
      </section>

      <div className="border-t border-border/60 bg-muted/20">
        <DhruvaOSOfferPlans />
      </div>

      <DhruvaOSOnboardingSteps />

      <section className="border-t border-border/60 bg-muted/20 py-14 sm:py-20" aria-labelledby="faq-heading">
        <Container size="sm" className="space-y-8">
          <div className="space-y-2 text-center">
            <h2 id="faq-heading" className="font-heading text-3xl font-bold text-foreground">
              Questions
            </h2>
          </div>
          <FAQAccordion items={FAQ_ITEMS} />
        </Container>
      </section>

      <DhruvaOSLaunchCta />
    </MarketingLayout>
  )
}
