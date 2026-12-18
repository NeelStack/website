import type { Metadata } from 'next'
import { getSiteUrl } from '@/lib/site-url'

export const DEFAULT_OG_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'NeelStack Solutions — Software Products & AI Systems',
} as const

export const DEFAULT_TWITTER_IMAGES = ['/twitter-image'] as const

export interface PageMetadataInput {
  title: string | { absolute: string }
  description: string
  path: string
  keywords?: string[]
  ogTitle?: string
  ogDescription?: string
  ogType?: 'website' | 'article'
  ogImageAlt?: string
  twitterTitle?: string
  twitterDescription?: string
  publishedTime?: string
  modifiedTime?: string
  authors?: string[]
  tags?: string[]
  robots?: Metadata['robots']
}

/**
 * Converts human-readable dates (e.g. "July 2, 2026") to ISO 8601 "YYYY-MM-DD"
 * at UTC noon to prevent local timezone offsets from shifting the calendar day.
 */
export function toIsoDate(dateInput: string): string {
  const trimmed = dateInput.trim()
  const isoPrefixMatch = /^(\d{4}-\d{2}-\d{2})/.exec(trimmed)
  if (isoPrefixMatch) {
    return isoPrefixMatch[1]
  }

  const parsed = new Date(`${trimmed} 12:00:00 UTC`)
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().slice(0, 10)
  }

  return trimmed
}

/**
 * Builds complete Next.js route Metadata with canonical URLs, explicit OpenGraph images,
 * and Twitter Card image defaults so subpage overrides never wipe root social previews.
 */
export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  ogTitle,
  ogDescription,
  ogType = 'website',
  ogImageAlt,
  twitterTitle,
  twitterDescription,
  publishedTime,
  modifiedTime,
  authors,
  tags,
  robots,
}: PageMetadataInput): Metadata {
  const baseUrl = getSiteUrl().replace(/\/+$/, '')
  const normalizedPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`
  const pageUrl = normalizedPath === '/' ? `${baseUrl}/` : `${baseUrl}${normalizedPath}`

  const resolvedTitle = typeof title === 'string' ? title : title.absolute
  const effectiveOgTitle = ogTitle ?? resolvedTitle
  const effectiveOgDescription = ogDescription ?? description
  const effectiveTwitterTitle = twitterTitle ?? effectiveOgTitle
  const effectiveTwitterDescription = twitterDescription ?? effectiveOgDescription

  const openGraphBase = {
    title: effectiveOgTitle,
    description: effectiveOgDescription,
    url: pageUrl,
    siteName: 'NeelStack Solutions',
    locale: 'en_US',
    images: [
      {
        ...DEFAULT_OG_IMAGE,
        ...(ogImageAlt ? { alt: ogImageAlt } : {}),
      },
    ],
  }

  const openGraph: Metadata['openGraph'] =
    ogType === 'article'
      ? {
          ...openGraphBase,
          type: 'article',
          ...(publishedTime ? { publishedTime } : {}),
          ...(modifiedTime ? { modifiedTime } : {}),
          ...(authors ? { authors } : {}),
          ...(tags ? { tags } : {}),
        }
      : {
          ...openGraphBase,
          type: 'website',
        }

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    ...(robots ? { robots } : {}),
    alternates: {
      canonical: normalizedPath,
    },
    openGraph,
    twitter: {
      card: 'summary_large_image',
      site: '@neelstack',
      creator: '@neelstack',
      title: effectiveTwitterTitle,
      description: effectiveTwitterDescription,
      images: [...DEFAULT_TWITTER_IMAGES],
    },
  }
}

/**
 * Builds schema.org BreadcrumbList structured data from an ordered path trail.
 */
export function buildBreadcrumbJsonLd(
  items: ReadonlyArray<{ name: string; path?: string }>
): Record<string, unknown> {
  const baseUrl = getSiteUrl().replace(/\/+$/, '')
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      ...(item.path !== undefined
        ? { item: item.path === '/' ? `${baseUrl}/` : `${baseUrl}${item.path}` }
        : {}),
    })),
  }
}
