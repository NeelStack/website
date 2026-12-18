#!/usr/bin/env node

/**
 * NeelStack Solutions — IndexNow Submission CLI
 *
 * Automatically notifies Microsoft Bing and participating IndexNow search engines
 * (Yandex, Seznam.cz, Naver) when pages are created or updated.
 *
 * Usage:
 *   node scripts/submit-indexnow.mjs                 # Submits priority URLs
 *   node scripts/submit-indexnow.mjs --dry-run       # Simulates payload without network request
 *   node scripts/submit-indexnow.mjs --all           # Submits all sitemap URLs
 *   node scripts/submit-indexnow.mjs --url <URL>     # Submits a specific URL
 *   node scripts/submit-indexnow.mjs --verify-key    # Verifies local & remote key file existence
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  INDEXNOW_API_ENDPOINT,
  BING_INDEXNOW_ENDPOINT,
  getSiteUrl,
  getIndexNowKey,
  getIndexNowKeyLocation,
  getSiteHost,
  filterEligibleUrls,
  getPriorityUrls,
  getAllPublicUrls,
} from '../lib/indexnow.ts'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')

function parseArgs() {
  const args = process.argv.slice(2)
  const options = {
    dryRun: false,
    all: false,
    priority: true,
    url: null,
    verifyKey: false,
    useBingEndpoint: false,
    help: false,
  }

  for (let i = 0; i < args.length; i++) {
    const arg = args[i]
    if (arg === '--dry-run') options.dryRun = true
    else if (arg === '--all') {
      options.all = true
      options.priority = false
    } else if (arg === '--priority') {
      options.priority = true
      options.all = false
    } else if (arg === '--url' && args[i + 1]) {
      options.url = args[++i]
      options.priority = false
      options.all = false
    } else if (arg === '--verify-key') options.verifyKey = true
    else if (arg === '--bing') options.useBingEndpoint = true
    else if (arg === '--help' || arg === '-h') options.help = true
  }

  return options
}

function verifyLocalKeyFile(key) {
  const expectedPath = path.join(rootDir, 'public', `${key}.txt`)
  if (!fs.existsSync(expectedPath)) {
    console.error(`❌ Local key file missing: public/${key}.txt`)
    return false
  }

  const content = fs.readFileSync(expectedPath, 'utf8').trim()
  if (content !== key) {
    console.error(`❌ Key file content mismatch! Expected "${key}", found "${content}"`)
    return false
  }

  console.log(`✅ Local verification key verified: public/${key}.txt matches API key.`)
  return true
}

async function verifyRemoteKeyFile(baseUrl, key) {
  const remoteUrl = `${baseUrl}/${key}.txt`
  console.log(`🔍 Checking remote verification URL: ${remoteUrl}`)
  try {
    const res = await fetch(remoteUrl, { method: 'GET' })
    if (!res.ok) {
      console.warn(`⚠️ Remote key returned HTTP ${res.status}. (Site might not be deployed yet).`)
      return false
    }
    const text = (await res.text()).trim()
    if (text === key) {
      console.log(`✅ Remote verification URL is live and serves exact key!`)
      return true
    } else {
      console.warn(`⚠️ Remote verification URL returned non-matching content: "${text.substring(0, 50)}..."`)
      return false
    }
  } catch (err) {
    console.warn(`⚠️ Could not reach remote URL: ${err.message}`)
    return false
  }
}

async function main() {
  const options = parseArgs()

  if (options.help) {
    console.log(`
NeelStack IndexNow CLI
======================
Commands:
  node scripts/submit-indexnow.mjs               Submit priority pages (Home, Services, Products, Blog)
  node scripts/submit-indexnow.mjs --all         Submit all public URLs from sitemap
  node scripts/submit-indexnow.mjs --url <URL>   Submit a single specific URL
  node scripts/submit-indexnow.mjs --dry-run     Preview URLs without making network requests
  node scripts/submit-indexnow.mjs --verify-key  Verify local & remote key file existence
  node scripts/submit-indexnow.mjs --bing        Use Bing endpoint directly
`)
    return
  }

  const baseUrl = getSiteUrl()
  const key = getIndexNowKey()
  const host = getSiteHost()
  const keyLocation = getIndexNowKeyLocation(key)
  const endpoint = options.useBingEndpoint ? BING_INDEXNOW_ENDPOINT : INDEXNOW_API_ENDPOINT

  console.log(`\n======================================================`)
  console.log(`🚀 NeelStack Solutions — IndexNow Engine`)
  console.log(`======================================================`)
  console.log(`Domain:        ${host}`)
  console.log(`Base URL:      ${baseUrl}`)
  console.log(`IndexNow Key:  ${key}`)
  console.log(`Key Location:  ${keyLocation}`)
  console.log(`Endpoint:      ${endpoint}`)
  console.log(`Dry Run:       ${options.dryRun ? 'YES (Simulated)' : 'NO (Live Submission)'}`)
  console.log(`------------------------------------------------------\n`)

  const isLocalKeyOk = verifyLocalKeyFile(key)
  if (!isLocalKeyOk) {
    console.error('Aborting: Please ensure public/<YOUR_KEY>.txt exists with your key.')
    process.exitCode = 1
    return
  }

  if (options.verifyKey) {
    await verifyRemoteKeyFile(baseUrl, key)
    return
  }

  let urls = []
  if (options.url) {
    urls = filterEligibleUrls([options.url], host)
    if (urls.length === 0) {
      console.error(`❌ Invalid or ineligible URL for host "${host}": ${options.url}`)
      process.exitCode = 1
      return
    }
  } else if (options.all) {
    urls = getAllPublicUrls()
  } else {
    urls = getPriorityUrls()
  }

  console.log(`Targeting ${urls.length} URLs:`)
  urls.slice(0, 8).forEach((u) => console.log(` • ${u}`))
  if (urls.length > 8) {
    console.log(`   ... and ${urls.length - 8} more.`)
  }
  console.log('')

  const payload = {
    host,
    key,
    keyLocation,
    urlList: urls,
  }

  if (options.dryRun) {
    console.log(`✨ [DRY RUN SUCCESSFUL] Payload ready for submission:`)
    console.log(JSON.stringify(payload, null, 2))
    return
  }

  console.log(`📤 Sending POST request to ${endpoint}...`)

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'User-Agent': 'NeelStack-IndexNow-CLI/1.0',
      },
      body: JSON.stringify(payload),
    })

    const status = response.status
    const text = await response.text()

    console.log(`\n------------------------------------------------------`)
    console.log(`HTTP Status:   ${status}`)

    if (status === 200) {
      console.log(`✅ Success (200 OK): URLs submitted and acknowledged by search engines.`)
    } else if (status === 202) {
      console.log(`ℹ️ Accepted (202): URLs received. Key validation is pending.`)
    } else if (status === 400) {
      console.log(`❌ Bad Request (400): Invalid request format.`)
    } else if (status === 403) {
      console.log(`❌ Forbidden (403): Key not found or key location inaccessible at ${keyLocation}.`)
    } else if (status === 422) {
      console.log(`❌ Unprocessable (422): URLs do not match host "${host}".`)
    } else if (status === 429) {
      console.log(`⚠️ Too Many Requests (429): Rate limited by IndexNow.`)
    } else {
      console.log(`Response body: ${text || '(empty)'}`)
    }
    console.log(`------------------------------------------------------\n`)

    if (status === 200 || status === 202) {
      console.log(`🎉 Search engines (Bing, Yandex, Seznam) have been notified of your URLs!`)
      console.log(`Verify delivery in Bing Webmaster Tools -> IndexNow tab.`)
    } else {
      process.exitCode = 1
    }
  } catch (err) {
    console.error(`❌ Network error while submitting to IndexNow: ${err.message}`)
    process.exitCode = 1
  }
}

main().catch((err) => {
  console.error('Fatal CLI Error:', err)
  process.exitCode = 1
})
