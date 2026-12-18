import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getAllPublicUrls } from '../lib/indexnow.ts'

const require = createRequire(import.meta.url)
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const { handler } = require(path.join(__dirname, '..', 'infra', 'aws', 'cloudfront-viewer-request.js'))

function makeEvent(uri, { host = 'neelstack.com', querystring = {} } = {}) {
  return {
    request: {
      uri,
      headers: { host: { value: host } },
      querystring,
    },
  }
}

describe('CloudFront Viewer Request Function', () => {
  it('redirects www host to canonical apex in a single hop (including trailing slash)', () => {
    const res = handler(
      makeEvent('/services/', {
        host: 'www.neelstack.com',
        querystring: { category: { value: 'ai' } },
      })
    )
    assert.equal(res.statusCode, 301)
    assert.equal(res.headers.location.value, 'https://neelstack.com/services?category=ai')
  })

  it('enforces legacy SEO redirects and trailing-slash removal with 301', () => {
    const cases = [
      ['/team', 'https://neelstack.com/about#leadership'],
      ['/index.html', 'https://neelstack.com/'],
      ['/index.php', 'https://neelstack.com/'],
      ['/services/index.html', 'https://neelstack.com/services'],
      ['/products/ai-company-os', 'https://neelstack.com/products'],
      ['/products/sarkari-mitra/', 'https://neelstack.com/products'],
      ['/blog/', 'https://neelstack.com/blog'],
    ]

    for (const [uri, expected] of cases) {
      const res = handler(makeEvent(uri))
      assert.equal(res.statusCode, 301, `Expected 301 for ${uri}`)
      assert.equal(res.headers.location.value, expected)
    }
  })

  it('rewrites clean extensionless routes to .html and preserves static assets & metadata files', () => {
    assert.equal(handler(makeEvent('/')).uri, '/index.html')
    assert.equal(handler(makeEvent('/services')).uri, '/services.html')
    assert.equal(handler(makeEvent('/services/ai-development/for/education')).uri, '/services/ai-development/for/education.html')
    assert.equal(handler(makeEvent('/opengraph-image')).uri, '/opengraph-image')
    assert.equal(handler(makeEvent('/twitter-image')).uri, '/twitter-image')
    assert.equal(handler(makeEvent('/sitemap.xml')).uri, '/sitemap.xml')
    assert.equal(handler(makeEvent('/robots.txt')).uri, '/robots.txt')
    assert.equal(handler(makeEvent('/manifest.webmanifest')).uri, '/manifest.webmanifest')
    assert.equal(handler(makeEvent('/_next/static/chunks/app.js')).uri, '/_next/static/chunks/app.js')
    assert.equal(handler(makeEvent('/images/illustrations/robot-404.webp')).uri, '/images/illustrations/robot-404.webp')
  })

  it('maps every public sitemap URL cleanly without unintended redirects', () => {
    for (const fullUrl of getAllPublicUrls()) {
      const pathname = new URL(fullUrl).pathname
      const res = handler(makeEvent(pathname))
      assert.equal(res.statusCode, undefined, `Did not expect redirect for sitemap URL ${pathname}`)
      const expectedUri = pathname === '/' ? '/index.html' : `${pathname}.html`
      assert.equal(res.uri, expectedUri)
    }
  })
})
