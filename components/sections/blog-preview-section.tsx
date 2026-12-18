import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { BlogCard } from '@/components/ui/blog-card'
import { Button } from '@/components/ui/button'
import { BLOG_POSTS } from '@/constants/blog'

export function BlogPreviewSection() {
  const previewPosts = BLOG_POSTS.slice(0, 3)

  return (
    <section id="blog" className="py-8 sm:py-10 md:py-12 border-t border-border/60 section-blend-top bg-surface/30">
      <Container>
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto space-y-3 mb-8 sm:mb-10">
          <span className="inline-block text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full border border-primary/25">
            Engineering Insights
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-foreground tracking-tight text-balance">
            Deep Dives &amp; Technical Lessons
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Architecture breakdowns, product development stories, AI implementations, and the lessons we learn building software at scale.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {previewPosts.map((post) => (
            <div key={post.id}>
              <BlogCard post={post} />
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-10 flex justify-center">
          <Button asChild variant="3d-secondary" size="lg" className="rounded-xl font-bold">
            <Link href="/blog" className="gap-2 group">
              Read all articles
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  )
}
