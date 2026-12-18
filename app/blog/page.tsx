import type { Metadata } from 'next'
import { Suspense } from 'react'
import { MarketingLayout } from '@/components/layouts/marketing-layout'
import { PageHero } from '@/components/ui/page-hero'
import { Container } from '@/components/ui/container'
import { BlogGrid } from '@/components/sections/blog-grid'
import { JsonLd } from '@/components/seo/json-ld'
import { BLOG_POSTS } from '@/constants/blog'
import { buildBreadcrumbJsonLd, createPageMetadata, toIsoDate } from '@/lib/seo'
import { getSiteUrl } from '@/lib/site-url'

export const metadata: Metadata = createPageMetadata({
  title: 'Engineering Blog — AI & Architecture',
  description:
    'Engineering insights, frontier AI research, product architecture notes, and software engineering deep dives from our team in India.',
  path: '/blog',
  ogTitle: 'Engineering Blog — Enterprise AI & Software Insights | NeelStack',
})

const CATEGORIES = [
  'All',
  'Industry Insights',
  'Artificial Intelligence',
  'Software Engineering',
  'System Design',
  'Architecture',
  'Developer Productivity',
  'Next.js',
  'React',
  'TypeScript',
  'Backend Engineering',
  'Startup Journey',
  'Technical Tutorials',
  'Product Development',
  'Engineering Best Practices',
]

export default function BlogPage() {
  const featuredPost = BLOG_POSTS.find((p) => p.featured)
  const regularPosts = BLOG_POSTS.filter((p) => !p.featured)
  const siteUrl = getSiteUrl()

  return (
    <MarketingLayout>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'NeelStack Engineering Blog',
          description:
            'Engineering insights, frontier AI research, product updates, and software engineering deep dives from the NeelStack team.',
          url: `${siteUrl}/blog`,
          publisher: {
            '@type': 'Organization',
            name: 'NeelStack Solutions Private Limited',
            url: siteUrl,
          },
          blogPost: BLOG_POSTS.map((post) => ({
            '@type': 'BlogPosting',
            headline: post.title,
            url: `${siteUrl}/blog/${post.slug}`,
            datePublished: toIsoDate(post.publishedAt),
            author: {
              '@type': 'Person',
              name: post.author.name,
            },
          })),
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ])}
      />
      <PageHero
        badge="Blog"
        title="Insights from Our Team"
        description="Engineering deep dives, product stories, architecture lessons, and technology perspectives from the team building NeelStack."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
      />

      <section className="pt-4 pb-10 sm:pt-5 sm:pb-12" aria-labelledby="blog-posts-heading">
        <Container>
          <h2 id="blog-posts-heading" className="sr-only">Blog posts</h2>

          <Suspense fallback={<div className="py-24 text-center text-muted-foreground">Loading posts...</div>}>
            <BlogGrid posts={regularPosts} featuredPost={featuredPost} categories={CATEGORIES} />
          </Suspense>
        </Container>
      </section>
    </MarketingLayout>
  )
}
