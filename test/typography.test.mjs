import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')

describe('Typography System & Clean Surface Invariants', () => {
  it('should map --font-heading to Plus Jakarta Sans and --font-sans to Inter without Geist shadowing', () => {
    const css = fs.readFileSync(path.join(rootDir, 'app', 'globals.css'), 'utf8')
    assert.match(css, /--font-sans:\s*var\(--font-inter\)/)
    assert.match(css, /--font-heading:\s*var\(--font-jakarta\)/)
    assert.match(css, /--font-mono:\s*var\(--font-geist-mono\)/)
    assert.doesNotMatch(css, /var\(--font-geist\),/)
  })

  it('should load only active Inter, Plus_Jakarta_Sans, and Geist_Mono fonts in root layout', () => {
    const layout = fs.readFileSync(path.join(rootDir, 'app', 'layout.tsx'), 'utf8')
    assert.match(layout, /Inter\(/)
    assert.match(layout, /Plus_Jakarta_Sans\(/)
    assert.match(layout, /Geist_Mono\(/)
    assert.doesNotMatch(layout, /Space_Grotesk/)
    assert.doesNotMatch(layout, /\bGeist\(/)
  })

  it('should omit full-viewport SVG fractal noise overlay and light-mode headline text-shadow', () => {
    const css = fs.readFileSync(path.join(rootDir, 'app', 'globals.css'), 'utf8')
    assert.doesNotMatch(css, /feTurbulence/)
    assert.match(css, /\.text-3d-headline\s*\{\s*text-shadow:\s*none;/)
    assert.doesNotMatch(css, /tactile-copilot-3d/)
  })

  it('header and marketing layout should stay free of Talk AI and fake AI Copilot triggers', () => {
    const header = fs.readFileSync(path.join(rootDir, 'components', 'navigation', 'header.tsx'), 'utf8')
    const layout = fs.readFileSync(path.join(rootDir, 'components', 'layouts', 'marketing-layout.tsx'), 'utf8')
    assert.doesNotMatch(header, /Talk AI|AiExplorationDrawer/)
    assert.doesNotMatch(layout, /FloatingConversionWidget/)
    assert.equal(fs.existsSync(path.join(rootDir, 'components', 'ui', 'floating-conversion-widget.tsx')), false)
  })
})
