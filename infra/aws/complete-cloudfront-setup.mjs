#!/usr/bin/env node

/**
 * Completes the remaining CloudFront Distribution, S3 OAC policy, ACM attachment,
 * Route 53 A/AAAA Alias records, IAM ARN tightening, and GitHub Variable wiring
 * after AWS Support clears CloudFront creation for the account.
 *
 * Usage:
 *   aws login
 *   node infra/aws/complete-cloudfront-setup.mjs
 */

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const S3_REGION = 'ap-south-1'
const DOMAIN = 'neelstack.com'
const OAC_NAME = 'neelstack-website-s3-oac'
const CF_FUNC_NAME = 'neelstack-url-rewrite-and-redirects'
const RESP_HDR_NAME = 'neelstack-security-headers'
const OIDC_ROLE_NAME = 'neelstack-github-actions-website-prod'
const GITHUB_REPO = 'NeelStack/website'

function aws(args) {
  const out = execFileSync('aws', [...args, '--output', 'json'], { encoding: 'utf8' }).trim()
  return out ? JSON.parse(out) : null
}

function awsRaw(args) {
  return execFileSync('aws', args, { encoding: 'utf8' }).trim()
}

function fileUri(p) {
  return `file://${p.replace(/\\/g, '/')}`
}

function withTempJson(name, obj, fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'neelstack-aws-'))
  const filePath = path.join(dir, name)
  fs.writeFileSync(filePath, JSON.stringify(obj, null, 2))
  try {
    return fn(filePath)
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }
}

function main() {
  const identity = aws(['sts', 'get-caller-identity'])
  const accountId = identity.Account
  const bucketName = `neelstack-website-prod-${accountId}`
  const s3OriginDomain = `${bucketName}.s3.${S3_REGION}.amazonaws.com`

  const oacs = aws(['cloudfront', 'list-origin-access-controls'])?.OriginAccessControlList?.Items || []
  const oac = oacs.find((item) => item.Name === OAC_NAME)
  if (!oac) {
    throw new Error(`Missing CloudFront OAC "${OAC_NAME}". Run initial provisioning first.`)
  }

  const cfFuncLive = aws(['cloudfront', 'describe-function', '--name', CF_FUNC_NAME, '--stage', 'LIVE'])
  const cfFuncArn = cfFuncLive.FunctionSummary.FunctionMetadata.FunctionARN

  const customPolicies =
    aws(['cloudfront', 'list-response-headers-policies', '--type', 'custom'])?.ResponseHeadersPolicyList?.Items || []
  const respPolicy = customPolicies.find(
    (p) => p.ResponseHeadersPolicy.ResponseHeadersPolicyConfig.Name === RESP_HDR_NAME
  )?.ResponseHeadersPolicy
  if (!respPolicy) {
    throw new Error(`Missing Response Headers Policy "${RESP_HDR_NAME}".`)
  }

  const certs = aws(['acm', 'list-certificates', '--region', 'us-east-1'])?.CertificateSummaryList || []
  const certSummary =
    certs.find((c) => c.DomainName === DOMAIN && c.Status === 'ISSUED') ||
    certs.find((c) => c.DomainName === DOMAIN && c.Status === 'PENDING_VALIDATION') ||
    certs.find((c) => c.DomainName === DOMAIN)
  if (!certSummary) {
    throw new Error(`Missing active ACM certificate for ${DOMAIN} in us-east-1.`)
  }
  const certDesc = aws([
    'acm',
    'describe-certificate',
    '--region',
    'us-east-1',
    '--certificate-arn',
    certSummary.CertificateArn,
  ]).Certificate
  const isCertIssued = certDesc.Status === 'ISSUED'

  const dists = aws(['cloudfront', 'list-distributions'])?.DistributionList?.Items || []
  let dist = dists.find(
    (d) => d.Comment === 'NeelStack Website Static CDN' || d.Origins?.Items?.some((o) => o.DomainName === s3OriginDomain)
  )

  if (!dist) {
    const distCfg = {
      CallerReference: `neelstack-website-prod-${accountId}`,
      Comment: 'NeelStack Website Static CDN',
      Enabled: true,
      HttpVersion: 'http2and3',
      IsIPV6Enabled: true,
      DefaultRootObject: 'index.html',
      PriceClass: 'PriceClass_All',
      Origins: {
        Quantity: 1,
        Items: [
          {
            Id: 's3-neelstack-website',
            DomainName: s3OriginDomain,
            OriginPath: '',
            CustomHeaders: { Quantity: 0 },
            S3OriginConfig: { OriginAccessIdentity: '' },
            ConnectionAttempts: 3,
            ConnectionTimeout: 10,
            OriginShield: { Enabled: false },
            OriginAccessControlId: oac.Id,
          },
        ],
      },
      DefaultCacheBehavior: {
        TargetOriginId: 's3-neelstack-website',
        TrustedSigners: { Enabled: false, Quantity: 0 },
        TrustedKeyGroups: { Enabled: false, Quantity: 0 },
        ViewerProtocolPolicy: 'redirect-to-https',
        AllowedMethods: {
          Quantity: 2,
          Items: ['HEAD', 'GET'],
          CachedMethods: { Quantity: 2, Items: ['HEAD', 'GET'] },
        },
        SmoothStreaming: false,
        Compress: true,
        CachePolicyId: '658327ea-f89d-4fab-a63d-7e88639e58f6',
        ResponseHeadersPolicyId: respPolicy.Id,
        FunctionAssociations: {
          Quantity: 1,
          Items: [{ FunctionARN: cfFuncArn, EventType: 'viewer-request' }],
        },
      },
      CustomErrorResponses: {
        Quantity: 2,
        Items: [
          { ErrorCode: 403, ResponsePagePath: '/404.html', ResponseCode: '404', ErrorCachingMinTTL: 60 },
          { ErrorCode: 404, ResponsePagePath: '/404.html', ResponseCode: '404', ErrorCachingMinTTL: 60 },
        ],
      },
      Aliases: isCertIssued ? { Quantity: 2, Items: [DOMAIN, `www.${DOMAIN}`] } : { Quantity: 0 },
      ViewerCertificate: isCertIssued
        ? {
            ACMCertificateArn: certDesc.CertificateArn,
            SSLSupportMethod: 'sni-only',
            MinimumProtocolVersion: 'TLSv1.2_2021',
          }
        : {
            CloudFrontDefaultCertificate: true,
          },
    }

    dist = withTempJson('cf-dist.json', distCfg, (cfgPath) => {
      return aws(['cloudfront', 'create-distribution', '--distribution-config', fileUri(cfgPath)]).Distribution
    })
  } else {
    const existingAliases = Array.isArray(dist.Aliases?.Items) ? dist.Aliases.Items : []
    const hasCanonicalAlias = existingAliases.some((alias) => alias.toLowerCase() === DOMAIN)
    const hasWwwAlias = existingAliases.some((alias) => alias.toLowerCase() === `www.${DOMAIN}`)
    const needsAliasOrCertUpdate =
      !hasCanonicalAlias || !hasWwwAlias || dist.ViewerCertificate?.ACMCertificateArn !== certDesc.CertificateArn

    if (isCertIssued && needsAliasOrCertUpdate) {
      const full = aws(['cloudfront', 'get-distribution-config', '--id', dist.Id])
      const cfg = full.DistributionConfig
      cfg.Aliases = { Quantity: 2, Items: [DOMAIN, `www.${DOMAIN}`] }
      cfg.ViewerCertificate = {
        ACMCertificateArn: certDesc.CertificateArn,
        SSLSupportMethod: 'sni-only',
        MinimumProtocolVersion: 'TLSv1.2_2021',
      }
      dist = withTempJson('cf-dist-update.json', cfg, (cfgPath) => {
        return aws([
          'cloudfront',
          'update-distribution',
          '--id',
          dist.Id,
          '--if-match',
          full.ETag,
          '--distribution-config',
          fileUri(cfgPath),
        ]).Distribution
      })
    }
  }

  withTempJson(
    's3-policy.json',
    {
      Version: '2012-10-17',
      Statement: [
        {
          Sid: 'AllowCloudFrontServicePrincipalReadOnly',
          Effect: 'Allow',
          Principal: { Service: 'cloudfront.amazonaws.com' },
          Action: 's3:GetObject',
          Resource: `arn:aws:s3:::${bucketName}/*`,
          Condition: {
            StringEquals: { 'AWS:SourceArn': dist.ARN },
          },
        },
      ],
    },
    (bpPath) => {
      awsRaw(['s3api', 'put-bucket-policy', '--bucket', bucketName, '--policy', fileUri(bpPath)])
    }
  )

  withTempJson(
    'iam-policy.json',
    {
      Version: '2012-10-17',
      Statement: [
        {
          Sid: 'S3WebsiteDeploy',
          Effect: 'Allow',
          Action: ['s3:ListBucket', 's3:GetObject', 's3:PutObject', 's3:DeleteObject'],
          Resource: [`arn:aws:s3:::${bucketName}`, `arn:aws:s3:::${bucketName}/*`],
        },
        {
          Sid: 'CloudFrontInvalidate',
          Effect: 'Allow',
          Action: ['cloudfront:CreateInvalidation', 'cloudfront:GetInvalidation'],
          Resource: dist.ARN,
        },
      ],
    },
    (ipPath) => {
      awsRaw([
        'iam',
        'put-role-policy',
        '--role-name',
        OIDC_ROLE_NAME,
        '--policy-name',
        'NeelStackWebsiteDeployPolicy',
        '--policy-document',
        fileUri(ipPath),
      ])
    }
  )

  const zones = aws(['route53', 'list-hosted-zones'])?.HostedZones || []
  const zone = zones.find((z) => z.Name === `${DOMAIN}.`)
  if (zone) {
    const zoneId = zone.Id.replace('/hostedzone/', '')
    withTempJson(
      'r53-aliases.json',
      {
        Changes: [
          {
            Action: 'UPSERT',
            ResourceRecordSet: {
              Name: `${DOMAIN}.`,
              Type: 'A',
              AliasTarget: { HostedZoneId: 'Z2FDTNDATAQYW2', DNSName: `${dist.DomainName}.`, EvaluateTargetHealth: false },
            },
          },
          {
            Action: 'UPSERT',
            ResourceRecordSet: {
              Name: `${DOMAIN}.`,
              Type: 'AAAA',
              AliasTarget: { HostedZoneId: 'Z2FDTNDATAQYW2', DNSName: `${dist.DomainName}.`, EvaluateTargetHealth: false },
            },
          },
          {
            Action: 'UPSERT',
            ResourceRecordSet: {
              Name: `www.${DOMAIN}.`,
              Type: 'A',
              AliasTarget: { HostedZoneId: 'Z2FDTNDATAQYW2', DNSName: `${dist.DomainName}.`, EvaluateTargetHealth: false },
            },
          },
          {
            Action: 'UPSERT',
            ResourceRecordSet: {
              Name: `www.${DOMAIN}.`,
              Type: 'AAAA',
              AliasTarget: { HostedZoneId: 'Z2FDTNDATAQYW2', DNSName: `${dist.DomainName}.`, EvaluateTargetHealth: false },
            },
          },
        ],
      },
      (r53Path) => {
        aws(['route53', 'change-resource-record-sets', '--hosted-zone-id', zoneId, '--change-batch', fileUri(r53Path)])
      }
    )
  }

  execFileSync('gh', ['variable', 'set', 'CLOUDFRONT_DISTRIBUTION_ID', '--repo', GITHUB_REPO, '--body', dist.Id])

  console.log(
    JSON.stringify(
      {
        cloudfrontId: dist.Id,
        cloudfrontArn: dist.ARN,
        cloudfrontDomain: dist.DomainName,
        cloudfrontStatus: dist.Status,
        acmStatus: certDesc.Status,
        customAliasesAttached: isCertIssued,
        stagingUrl: `https://${dist.DomainName}/`,
      },
      null,
      2
    )
  )

  if (!isCertIssued) {
    console.log(
      `\nNote: ACM certificate status is still "${certDesc.Status}". Once ACM shows "ISSUED", re-run this script once to attach ${DOMAIN} and www.${DOMAIN} aliases.`
    )
  }
}

main()
