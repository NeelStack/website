#!/usr/bin/env node

/**
 * Provisions or updates the AWS Lambda Function URL contact mailer (`neelstack-contact-mailer`)
 * in ap-south-1 and wires `NEXT_PUBLIC_FORM_ENDPOINT` into GitHub Repository Variables.
 *
 * Usage:
 *   node infra/aws/setup-contact-lambda.mjs
 *   RESEND_API_KEY=re_xxx node infra/aws/setup-contact-lambda.mjs
 */

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const REGION = 'ap-south-1'
const FUNCTION_NAME = 'neelstack-contact-mailer'
const ROLE_NAME = 'neelstack-contact-mailer-lambda-role'
const GITHUB_REPO = 'NeelStack/website'
const RUNTIME = 'nodejs22.x'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..', '..')

const CRC_TABLE = (() => {
  const table = new Uint32Array(256)
  for (let i = 0; i < 256; i += 1) {
    let c = i
    for (let j = 0; j < 8; j += 1) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1)
    }
    table[i] = c >>> 0
  }
  return table
})()

function crc32(buf) {
  let crc = 0xffffffff
  for (let i = 0; i < buf.length; i += 1) {
    crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8)
  }
  return (crc ^ 0xffffffff) >>> 0
}

/**
 * Builds a portable ZIP buffer with Unix permissions and forward-slash entry paths.
 */
function createZipBuffer(entries) {
  const localParts = []
  const centralParts = []
  let offset = 0

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name.replace(/\\/g, '/'), 'utf8')
    const rawBuf = Buffer.isBuffer(entry.content) ? entry.content : Buffer.from(entry.content, 'utf8')
    const compressedBuf = zlib.deflateRawSync(rawBuf)
    const checksum = crc32(rawBuf)

    const localHeader = Buffer.alloc(30)
    localHeader.writeUInt32LE(0x04034b50, 0)
    localHeader.writeUInt16LE(20, 4)
    localHeader.writeUInt16LE(0, 6)
    localHeader.writeUInt16LE(8, 8)
    localHeader.writeUInt16LE(0, 10)
    localHeader.writeUInt16LE(0, 12)
    localHeader.writeUInt32LE(checksum, 14)
    localHeader.writeUInt32LE(compressedBuf.length, 18)
    localHeader.writeUInt32LE(rawBuf.length, 22)
    localHeader.writeUInt16LE(nameBuf.length, 26)
    localHeader.writeUInt16LE(0, 28)

    localParts.push(localHeader, nameBuf, compressedBuf)

    const centralHeader = Buffer.alloc(46)
    centralHeader.writeUInt32LE(0x02014b50, 0)
    centralHeader.writeUInt16LE(0x031e, 4)
    centralHeader.writeUInt16LE(20, 6)
    centralHeader.writeUInt16LE(0, 8)
    centralHeader.writeUInt16LE(8, 10)
    centralHeader.writeUInt16LE(0, 12)
    centralHeader.writeUInt16LE(0, 14)
    centralHeader.writeUInt32LE(checksum, 16)
    centralHeader.writeUInt32LE(compressedBuf.length, 20)
    centralHeader.writeUInt32LE(rawBuf.length, 24)
    centralHeader.writeUInt16LE(nameBuf.length, 28)
    centralHeader.writeUInt16LE(0, 30)
    centralHeader.writeUInt16LE(0, 32)
    centralHeader.writeUInt16LE(0, 34)
    centralHeader.writeUInt16LE(0, 36)
    centralHeader.writeUInt32LE((0o100644 << 16) >>> 0, 38)
    centralHeader.writeUInt32LE(offset, 42)

    centralParts.push(centralHeader, nameBuf)
    offset += localHeader.length + nameBuf.length + compressedBuf.length
  }

  const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0)
  const endRecord = Buffer.alloc(22)
  endRecord.writeUInt32LE(0x06054b50, 0)
  endRecord.writeUInt16LE(0, 4)
  endRecord.writeUInt16LE(0, 6)
  endRecord.writeUInt16LE(entries.length, 8)
  endRecord.writeUInt16LE(entries.length, 10)
  endRecord.writeUInt32LE(centralSize, 12)
  endRecord.writeUInt32LE(offset, 16)
  endRecord.writeUInt16LE(0, 20)

  return Buffer.concat([...localParts, ...centralParts, endRecord])
}

function awsJson(args) {
  const out = execFileSync('aws', [...args, '--output', 'json'], { encoding: 'utf8' }).trim()
  return out ? JSON.parse(out) : null
}

function awsTry(args) {
  try {
    return awsJson(args)
  } catch {
    return null
  }
}

function buildLambdaPackageZip() {
  const indexSource = fs.readFileSync(path.join(__dirname, 'contact-lambda', 'index.mjs'), 'utf8')
  const validationTs = fs.readFileSync(path.join(REPO_ROOT, 'lib', 'validation.ts'), 'utf8')

  const transpiled = ts.transpileModule(validationTs, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
      removeComments: false,
    },
  })

  return createZipBuffer([
    { name: 'package.json', content: JSON.stringify({ type: 'module' }, null, 2) },
    { name: 'index.mjs', content: indexSource },
    { name: 'validation.mjs', content: transpiled.outputText },
  ])
}

async function sleep(ms) {
  await new Promise((resolve) => setTimeout(resolve, ms))
}

function ensureExecutionRole() {
  const existing = awsTry(['iam', 'get-role', '--role-name', ROLE_NAME])
  if (existing?.Role?.Arn) {
    return { arn: existing.Role.Arn, created: false }
  }

  const trustPolicy = {
    Version: '2012-10-17',
    Statement: [
      {
        Effect: 'Allow',
        Principal: { Service: 'lambda.amazonaws.com' },
        Action: 'sts:AssumeRole',
      },
    ],
  }

  const created = awsJson([
    'iam',
    'create-role',
    '--role-name',
    ROLE_NAME,
    '--assume-role-policy-document',
    JSON.stringify(trustPolicy),
    '--description',
    'Execution role for NeelStack contact mailer Lambda in ap-south-1',
  ])

  awsTry([
    'iam',
    'attach-role-policy',
    '--role-name',
    ROLE_NAME,
    '--policy-arn',
    'arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole',
  ])

  return { arn: created.Role.Arn, created: true }
}

function waitUntilLambdaActive() {
  execFileSync('aws', ['lambda', 'wait', 'function-active-v2', '--region', REGION, '--function-name', FUNCTION_NAME])
  execFileSync('aws', ['lambda', 'wait', 'function-updated-v2', '--region', REGION, '--function-name', FUNCTION_NAME])
}

function getAllowedOriginsCsv(cloudFrontDomain) {
  const origins = ['https://neelstack.com', 'https://www.neelstack.com']
  if (cloudFrontDomain) {
    origins.push(`https://${cloudFrontDomain}`)
  }
  return origins
}

async function main() {
  const identity = awsJson(['sts', 'get-caller-identity'])
  console.log(`AWS Account: ${identity.Account} (${identity.Arn})`)

  const cloudFrontDomain = awsTry([
    'cloudfront',
    'get-distribution',
    '--id',
    'E1O3MWN0A41111',
  ])?.Distribution?.DomainName

  const allowedOrigins = getAllowedOriginsCsv(cloudFrontDomain)
  const { arn: roleArn, created: roleCreated } = ensureExecutionRole()
  if (roleCreated) {
    console.log(`Created IAM role ${ROLE_NAME}; waiting 10s for IAM propagation...`)
    await sleep(10_000)
  }

  const zipBuf = buildLambdaPackageZip()
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'neelstack-lambda-'))
  const zipPath = path.join(tmpDir, 'function.zip')
  fs.writeFileSync(zipPath, zipBuf)

  try {
    const existingFn = awsTry(['lambda', 'get-function', '--region', REGION, '--function-name', FUNCTION_NAME])
    const existingEnv = existingFn?.Configuration?.Environment?.Variables || {}
    const resendApiKey = process.env.RESEND_API_KEY?.trim() || existingEnv.RESEND_API_KEY || ''

    const envVars = {
      ALLOWED_ORIGINS: allowedOrigins.join(','),
      CONTACT_RECEIVER_EMAIL: existingEnv.CONTACT_RECEIVER_EMAIL || 'contact@neelstack.com',
      CONTACT_SENDER_EMAIL:
        existingEnv.CONTACT_SENDER_EMAIL || 'NeelStack Notifications <noreply@neelstack.com>',
      NEXT_PUBLIC_SITE_URL: 'https://neelstack.com',
      ...(resendApiKey ? { RESEND_API_KEY: resendApiKey } : {}),
    }

    if (!existingFn) {
      awsJson([
        'lambda',
        'create-function',
        '--region',
        REGION,
        '--function-name',
        FUNCTION_NAME,
        '--runtime',
        RUNTIME,
        '--role',
        roleArn,
        '--handler',
        'index.handler',
        '--zip-file',
        `fileb://${zipPath.replace(/\\/g, '/')}`,
        '--timeout',
        '10',
        '--memory-size',
        '256',
        '--description',
        'Validates lead submissions and dispatches branded emails via Resend',
        '--environment',
        JSON.stringify({ Variables: envVars }),
      ])
      console.log(`Created Lambda function ${FUNCTION_NAME} in ${REGION}.`)
    } else {
      awsJson([
        'lambda',
        'update-function-code',
        '--region',
        REGION,
        '--function-name',
        FUNCTION_NAME,
        '--zip-file',
        `fileb://${zipPath.replace(/\\/g, '/')}`,
      ])
      waitUntilLambdaActive()
      awsJson([
        'lambda',
        'update-function-configuration',
        '--region',
        REGION,
        '--function-name',
        FUNCTION_NAME,
        '--runtime',
        RUNTIME,
        '--handler',
        'index.handler',
        '--timeout',
        '10',
        '--memory-size',
        '256',
        '--environment',
        JSON.stringify({ Variables: envVars }),
      ])
      console.log(`Updated Lambda function ${FUNCTION_NAME} in ${REGION}.`)
    }

    waitUntilLambdaActive()

    const corsConfig = {
      AllowOrigins: allowedOrigins,
      AllowMethods: ['POST'],
      AllowHeaders: ['content-type', 'accept'],
      MaxAge: 86400,
    }

    const existingUrl = awsTry(['lambda', 'get-function-url-config', '--region', REGION, '--function-name', FUNCTION_NAME])
    const urlConfig = existingUrl
      ? awsJson([
          'lambda',
          'update-function-url-config',
          '--region',
          REGION,
          '--function-name',
          FUNCTION_NAME,
          '--auth-type',
          'NONE',
          '--cors',
          JSON.stringify(corsConfig),
        ])
      : awsJson([
          'lambda',
          'create-function-url-config',
          '--region',
          REGION,
          '--function-name',
          FUNCTION_NAME,
          '--auth-type',
          'NONE',
          '--cors',
          JSON.stringify(corsConfig),
        ])

    awsTry([
      'lambda',
      'add-permission',
      '--region',
      REGION,
      '--function-name',
      FUNCTION_NAME,
      '--statement-id',
      'FunctionUrlAllowPublicAccess',
      '--action',
      'lambda:InvokeFunctionUrl',
      '--principal',
      '*',
      '--function-url-auth-type',
      'NONE',
    ])

    awsTry([
      'lambda',
      'add-permission',
      '--region',
      REGION,
      '--function-name',
      FUNCTION_NAME,
      '--statement-id',
      'FunctionUrlAllowPublicInvoke',
      '--action',
      'lambda:InvokeFunction',
      '--principal',
      '*',
      '--invoked-via-function-url',
    ])

    const functionUrl = urlConfig.FunctionUrl.replace(/\/$/, '')
    console.log(`Lambda Function URL: ${functionUrl}`)

    execFileSync('gh', [
      'variable',
      'set',
      'NEXT_PUBLIC_FORM_ENDPOINT',
      '--repo',
      GITHUB_REPO,
      '--body',
      functionUrl,
    ])
    console.log(`Updated GitHub Variable NEXT_PUBLIC_FORM_ENDPOINT on ${GITHUB_REPO}.`)

    if (!resendApiKey) {
      console.log(
        `\nWARNING: RESEND_API_KEY is not set on ${FUNCTION_NAME} yet.\n` +
          `Set it with:\n` +
          `  aws lambda update-function-configuration --region ${REGION} --function-name ${FUNCTION_NAME} --environment '{"Variables":{"ALLOWED_ORIGINS":"${allowedOrigins.join(',')}","CONTACT_RECEIVER_EMAIL":"contact@neelstack.com","CONTACT_SENDER_EMAIL":"NeelStack Notifications <noreply@neelstack.com>","NEXT_PUBLIC_SITE_URL":"https://neelstack.com","RESEND_API_KEY":"YOUR_KEY"}}'`
      )
    } else {
      console.log(`RESEND_API_KEY is configured on ${FUNCTION_NAME}. Ready to send live emails.`)
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
