import fs from 'node:fs'
import path from 'node:path'

/**
 * Normalizes Next.js 16 Windows static-export segment RSC files under `./out`.
 *
 * Upstream Next.js (`collectSegmentPaths` on Windows) preserves backslashes when
 * constructing segment prefetch paths, creating nested directories like
 * `out/contact/__next.contact/__PAGE__.txt` instead of the dot-separated file
 * `out/contact/__next.contact.__PAGE__.txt` expected by the client router.
 *
 * On Linux/macOS where Next.js already writes dot-separated files, this script
 * finds zero nested `__next.*` directories and exits as a safe no-op.
 */
export function normalizeStaticExportDir(outDir = path.resolve(process.cwd(), 'out')) {
  if (!fs.existsSync(outDir)) return { renamedCount: 0 }

  let renamedCount = 0
  const nestedNextDirs = []

  function findNestedNextDirs(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue
      const fullPath = path.join(dir, entry.name)
      if (entry.name.startsWith('__next.')) {
        nestedNextDirs.push(fullPath)
      } else {
        findNestedNextDirs(fullPath)
      }
    }
  }

  function collectFiles(dir, files = []) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name)
      if (entry.isDirectory()) collectFiles(fullPath, files)
      else if (entry.isFile()) files.push(fullPath)
    }
    return files
  }

  findNestedNextDirs(outDir)

  for (const nextDir of nestedNextDirs) {
    const parentRouteDir = path.dirname(nextDir)
    const dirName = path.basename(nextDir)
    for (const filePath of collectFiles(nextDir)) {
      const relInsideNextDir = path.relative(nextDir, filePath)
      const dotParts = relInsideNextDir.split(path.sep).join('.')
      const targetPath = path.join(parentRouteDir, `${dirName}.${dotParts}`)
      fs.renameSync(filePath, targetPath)
      renamedCount++
    }
    fs.rmSync(nextDir, { recursive: true, force: true })
  }

  return { renamedCount }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))
if (isMain) {
  const { renamedCount } = normalizeStaticExportDir()
  if (renamedCount > 0) {
    console.log(`Normalized ${renamedCount} nested Next.js RSC segment files in ./out`)
  }
}
