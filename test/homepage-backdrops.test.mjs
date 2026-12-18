import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')

const EXPECTED_BACKDROPS = [
  'hero-architecture-light.webp',
  'hero-architecture-dark.webp',
  'products-neural-light.webp',
  'products-neural-dark.webp',
  'cta-horizon-light.webp',
  'cta-horizon-dark.webp',
]

describe('Homepage Architectural Backdrop Assets & Scope', () => {
  it('should provide optimized light and dark WebP backdrops under public/images/backgrounds/', async () => {
    const bgDir = path.join(rootDir, 'public', 'images', 'backgrounds')

    for (const filename of EXPECTED_BACKDROPS) {
      const fullPath = path.join(bgDir, filename)
      assert.equal(fs.existsSync(fullPath), true, `Missing backdrop asset: ${filename}`)

      const stat = fs.statSync(fullPath)
      assert.ok(stat.size > 0 && stat.size < 50 * 1024, `${filename} size should be lightweight (<50KB), got ${stat.size}B`)

      const meta = await sharp(fullPath).metadata()
      assert.equal(meta.format, 'webp')
      assert.equal(meta.width, 1600)
      assert.equal(meta.height, 900)
    }
  })

  it('should scope SectionBackdropImage strictly to homepage-only sections', () => {
    const allowedUsers = new Set([
      'components/ui/section-backdrop-image.tsx',
      'components/sections/hero-section.tsx',
      'components/sections/dhruvaos-showcase-section.tsx',
      'components/sections/free-consultation-cta.tsx',
    ])

    const sourceFiles = []
    function walk(dir) {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name)
        if (entry.isDirectory()) {
          walk(full)
        } else if (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) {
          sourceFiles.push(full)
        }
      }
    }
    walk(path.join(rootDir, 'app'))
    walk(path.join(rootDir, 'components'))

    for (const file of sourceFiles) {
      const rel = path.relative(rootDir, file).replace(/\\/g, '/')
      const content = fs.readFileSync(file, 'utf8')

      if (content.includes('SectionBackdropImage') || content.includes('/images/backgrounds/')) {
        assert.ok(
          allowedUsers.has(rel),
          `Backdrop image usage leaked outside homepage-exclusive components into ${rel}`
        )
      }
    }

    const homePage = fs.readFileSync(path.join(rootDir, 'app', 'page.tsx'), 'utf8')
    assert.match(homePage, /HeroSection/)
    assert.match(homePage, /DhruvaOSShowcaseSection/)
    assert.match(homePage, /FreeConsultationCTA/)
  })
})
