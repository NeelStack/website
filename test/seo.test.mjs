import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  BLOG_SLUGS,
  CORE_PUBLIC_PATHS,
  INDUSTRY_SLUGS,
  PRIORITY_BLOG_SLUGS,
  PRIORITY_PRODUCT_SLUGS,
  PRIORITY_SERVICE_SLUGS,
  PRODUCT_SLUGS,
  SERVICE_SLUGS,
  getAllPublicUrls,
} from '../lib/indexnow.ts'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')

function readText(relPath) {
  return fs.readFileSync(path.join(rootDir, relPath), 'utf8')
}

describe('SEO Metadata, Canonical & Sitemap Invariants', () => {
  it('app/services/[id]/page.tsx should export canonical, OG/Twitter via createPageMetadata and dynamic service count', () => {
    const content = readText('app/services/[id]/page.tsx')
    assert.match(content, /createPageMetadata\(/)
    assert.match(content, /path:\s*`\/services\/\$\{service\.id\}`/)
    assert.doesNotMatch(content, /Browse all 11 services/)
  })

  it('app/services/page.tsx should stay static without awaiting server searchParams', () => {
    const content = readText('app/services/page.tsx')
    assert.doesNotMatch(content, /searchParams/)
    assert.match(content, /createPageMetadata\(/)
  })

  it('app/sitemap.ts should include /partnerships and avoid synthetic new Date() timestamps', () => {
    const content = readText('app/sitemap.ts')
    assert.match(content, /\/partnerships/)
    assert.doesNotMatch(content, /new Date\(\)/)
  })

  it('app/blog/[slug]/page.tsx should normalize dates to ISO 8601, use raster logo, and emit BreadcrumbList JSON-LD', () => {
    const content = readText('app/blog/[slug]/page.tsx')
    assert.match(content, /toIsoDate\(/)
    assert.match(content, /buildBreadcrumbJsonLd\(/)
    assert.match(content, /logo-mark\.png/)
    assert.doesNotMatch(content, /icon\.svg/)
  })

  it('OG and Twitter image generators should use inline SVG geometry instead of missing ✦ font glyph', () => {
    for (const file of ['app/opengraph-image.tsx', 'app/twitter-image.tsx']) {
      const content = readText(file)
      assert.doesNotMatch(content, /✦/)
      assert.match(content, /<svg/)
    }
  })

  it('lib/indexnow.ts and scripts/submit-indexnow.mjs should stay synced with constants/ and sitemap routes without dead URLs', () => {
    const servicesSrc = readText('constants/services.ts')
    const productsSrc = readText('constants/products.ts')
    const industriesSrc = readText('constants/industries.ts')
    const blogSrc = readText('constants/blog.ts')
    const cliSrc = readText('scripts/submit-indexnow.mjs')

    const actualServices = [...servicesSrc.matchAll(/\bid:\s*'([^']+)'/g)].map((m) => m[1]).sort()
    const actualProducts = [...productsSrc.matchAll(/\bid:\s*'([^']+)'/g)].map((m) => m[1]).sort()
    const actualIndustries = [...industriesSrc.matchAll(/\bid:\s*'([^']+)'/g)].map((m) => m[1]).sort()
    const actualBlog = [...blogSrc.matchAll(/\bslug:\s*'([^']+)'/g)].map((m) => m[1]).sort()

    assert.deepEqual([...SERVICE_SLUGS].sort(), actualServices)
    assert.deepEqual([...PRODUCT_SLUGS].sort(), actualProducts)
    assert.deepEqual([...INDUSTRY_SLUGS].sort(), actualIndustries)
    assert.deepEqual([...BLOG_SLUGS].sort(), actualBlog)

    for (const slug of PRIORITY_SERVICE_SLUGS) {
      assert.ok(actualServices.includes(slug), `Unknown priority service slug in IndexNow: ${slug}`)
    }
    for (const slug of PRIORITY_PRODUCT_SLUGS) {
      assert.ok(actualProducts.includes(slug), `Unknown priority product slug in IndexNow: ${slug}`)
    }
    for (const slug of PRIORITY_BLOG_SLUGS) {
      assert.ok(actualBlog.includes(slug), `Unknown priority blog slug in IndexNow: ${slug}`)
    }

    const expectedTotal =
      CORE_PUBLIC_PATHS.length +
      actualBlog.length +
      actualProducts.length +
      actualServices.length +
      actualIndustries.length +
      actualServices.length * actualIndustries.length

    const allUrls = getAllPublicUrls()
    assert.equal(allUrls.length, expectedTotal)
    assert.ok(
      allUrls.some((url) => url.endsWith('/partnerships')),
      'Expected getAllPublicUrls() to include /partnerships'
    )

    assert.match(cliSrc, /\.\.\/lib\/indexnow\.ts/)
    assert.doesNotMatch(cliSrc, /autonomous-agents|fullstack-ai-engineering|\/for\/fintech/)
  })

  it('website copy should reflect truthful DhruvaOS QA status, unified founder name, and grant-safe positioning', () => {
    const filesToCheck = [
      'app/products/dhruvaos/page.tsx',
      'app/privacy/page.tsx',
      'constants/blog.ts',
      'constants/products.ts',
      'app/whitepapers/ai-company-operating-system/page.tsx',
      'app/support/page.tsx',
      'app/contact/page.tsx',
      'app/careers/page.tsx',
    ]
    for (const file of filesToCheck) {
      const content = readText(file)
      assert.doesNotMatch(
        content,
        /14 Nov(?:ember)? 2026|November 14,?\s*2026|November 14 Full Launch/i,
        `Found stale Nov 2026 launch date in ${file}`
      )
      assert.doesNotMatch(content, /Vercel Analytics/i, `Found stale Vercel Analytics mention in ${file}`)
      assert.doesNotMatch(content, /\bShyam Chaurasiya\b/, `Found inconsistent short founder name in ${file}`)
    }

    assert.doesNotMatch(readText('app/support/page.tsx'), /Coming Soon/i)
    assert.doesNotMatch(readText('app/contact/page.tsx'), /Bengaluru/i)
    assert.doesNotMatch(readText('app/careers/page.tsx'), /don&apos;t have active openings/i)
    assert.doesNotMatch(readText('app/whitepapers/ai-company-operating-system/page.tsx'), /18 to 11 months/i)
    assert.match(readText('app/refund-policy/page.tsx'), /reschedule a session/)

    const blogContent = readText('constants/blog.ts')
    assert.equal(
      (blogContent.match(/relatedLinks:/g) || []).length,
      BLOG_SLUGS.length,
      'Every blog post in constants/blog.ts must include contextual relatedLinks'
    )
  })

  it('every indexable public page using custom openGraph should preserve image defaults via createPageMetadata', () => {
    const pageFiles = []
    function walk(dir) {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name)
        if (entry.isDirectory()) {
          walk(full)
        } else if (entry.name === 'page.tsx') {
          pageFiles.push(full)
        }
      }
    }
    walk(path.join(rootDir, 'app'))

    for (const absPath of pageFiles) {
      const rel = path.relative(rootDir, absPath).replace(/\\/g, '/')
      const src = fs.readFileSync(absPath, 'utf8')
      if (src.includes('permanentRedirect(')) {
        continue
      }
      if (rel === 'app/page.tsx') {
        assert.match(src, /canonical:\s*'\/'/)
        continue
      }
      assert.ok(
        src.includes('createPageMetadata('),
        `Expected ${rel} to use createPageMetadata() so canonical, og:image, and twitter:image stay intact`
      )
      assert.ok(src.includes('JsonLd'), `Expected ${rel} to emit JSON-LD structured data`)
    }
  })
})
