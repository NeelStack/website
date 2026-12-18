import type { MetadataRoute } from 'next'
import { getSiteUrl } from '@/lib/site-url'

export const dynamic = 'force-static'
import { toIsoDate } from '@/lib/seo'
import { BLOG_POSTS } from '@/constants/blog'
import { SERVICES } from '@/constants/services'
import { PRODUCTS } from '@/constants/products'
import { INDUSTRIES } from '@/constants/industries'

const LEGAL_LAST_UPDATED = '2026-12-17'
const WHITEPAPER_LAST_MODIFIED = '2026-12-17'

/**
 * Next.js App Router dynamic sitemap generator.
 * Indexes public production routes including:
 * - Core pages & technology hubs
 * - All blog posts (with genuine ISO published dates)
 * - All products, services, industry hubs & service-for-industry pages
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl().replace(/\/+$/, '')

  // 1. Core Top-Level Pages
  const corePages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/services`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/products`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/technologies`, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/blog`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/case-studies`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/industries`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/partnerships`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/portfolio`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/pricing`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/training`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/roadmap`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/whitepapers`, changeFrequency: 'monthly', priority: 0.7 },
    {
      url: `${baseUrl}/whitepapers/ai-company-operating-system`,
      lastModified: WHITEPAPER_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    { url: `${baseUrl}/security`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/careers`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/government-solutions`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/recruitment-staffing`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/ai-data-operations`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/research-innovation`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/contact`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/book-consultation`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/request-quote`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/support`, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/privacy`, lastModified: LEGAL_LAST_UPDATED, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: LEGAL_LAST_UPDATED, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/refund-policy`, lastModified: LEGAL_LAST_UPDATED, changeFrequency: 'yearly', priority: 0.3 },
  ]

  // 2. Blog Posts (real ISO 8601 publication dates)
  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: toIsoDate(post.publishedAt),
    changeFrequency: 'monthly',
    priority: post.featured ? 0.9 : 0.8,
  }))

  // 3. Products
  const productRoutes: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: `${baseUrl}/products/${product.id}`,
    changeFrequency: 'weekly',
    priority: product.id === 'dhruvaos' || product.id === 'toolvines' ? 0.95 : 0.85,
  }))

  // 4. Services
  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: `${baseUrl}/services/${service.id}`,
    changeFrequency: 'weekly',
    priority: 0.9,
  }))

  // 5. Industries
  const industryRoutes: MetadataRoute.Sitemap = INDUSTRIES.map((ind) => ({
    url: `${baseUrl}/industries/${ind.id}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  // 6. Service-for-Industry Matrix
  const matrixRoutes: MetadataRoute.Sitemap = []
  for (const s of SERVICES) {
    for (const ind of INDUSTRIES) {
      matrixRoutes.push({
        url: `${baseUrl}/services/${s.id}/for/${ind.id}`,
        changeFrequency: 'monthly',
        priority: 0.65,
      })
    }
  }

  return [
    ...corePages,
    ...blogRoutes,
    ...productRoutes,
    ...serviceRoutes,
    ...industryRoutes,
    ...matrixRoutes,
  ]
}
