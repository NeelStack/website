const CONTACT_EMAIL = 'contact@neelstack.com'
const DEFAULT_SENDER_EMAIL = 'NeelStack Notifications <noreply@neelstack.com>'
const DEFAULT_SITE_URL = 'https://neelstack.com'
const MAX_BODY_BYTES = 16384
const RATE_LIMIT_MAX = 5
const RATE_LIMIT_WINDOW_MS = 60_000

const DEFAULT_ALLOWED_ORIGINS = [
  'https://neelstack.com',
  'https://www.neelstack.com',
  'https://d2o8ztcvn6pd58.cloudfront.net',
]

const ipRateLimitMap = new Map()
let cachedValidatorPromise = null

function getHeader(headers, targetName) {
  if (!headers || typeof headers !== 'object') return ''
  const needle = targetName.toLowerCase()
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === needle && typeof value === 'string') {
      return value
    }
  }
  return ''
}

function getAllowedOrigins() {
  const configured = process.env.ALLOWED_ORIGINS?.trim()
  if (!configured) return DEFAULT_ALLOWED_ORIGINS
  return configured
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
}

/**
 * Checks the Origin header using exact scheme + host matching to avoid URL substring bypasses.
 */
export function isAllowedOrigin(originHeader, allowedOrigins = getAllowedOrigins()) {
  if (!originHeader || typeof originHeader !== 'string') return false
  try {
    const parsed = new URL(originHeader.trim())
    const normalized = `${parsed.protocol}//${parsed.host}`.toLowerCase()
    const allowedSet = new Set(
      allowedOrigins
        .map((entry) => {
          try {
            const url = new URL(entry.trim())
            return `${url.protocol}//${url.host}`.toLowerCase()
          } catch {
            return ''
          }
        })
        .filter(Boolean)
    )
    return allowedSet.has(normalized)
  } catch {
    return false
  }
}

export function escapeHtml(str) {
  if (!str) return ''
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

function checkRateLimit(ip, map = ipRateLimitMap, now = Date.now()) {
  const existing = map.get(ip)
  if (!existing || now > existing.resetTime) {
    const entry = { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS }
    map.set(ip, entry)
    if (map.size > 500) {
      for (const [key, value] of map.entries()) {
        if (now > value.resetTime) map.delete(key)
      }
    }
    return { allowed: true, remaining: RATE_LIMIT_MAX - 1 }
  }
  if (existing.count >= RATE_LIMIT_MAX) {
    return { allowed: false, remaining: 0 }
  }
  existing.count += 1
  return { allowed: true, remaining: RATE_LIMIT_MAX - existing.count }
}

/**
 * Renders the branded NeelStack transactional HTML notification email.
 */
export function renderBrandedEmail({
  badge,
  badgeBg,
  badgeText,
  badgeBorder,
  headline,
  subheadline,
  fields,
  messageHeading,
  messageContent,
  replyEmail,
  replyName,
  subject,
  sourceIp,
  siteUrl = DEFAULT_SITE_URL,
}) {
  const formattedIst = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'full',
    timeStyle: 'medium',
  })
  const cleanSiteUrl = siteUrl.replace(/\/$/, '')
  const logoUrl = `${cleanSiteUrl}/logo-dark.png`

  const fieldsHtml = fields
    .map((field, idx) => {
      const escapedVal = escapeHtml(field.value)
      let valHtml = escapedVal
      if (field.isLink === 'email') {
        valHtml = `<a href="mailto:${escapedVal}" style="color: #2563eb; text-decoration: none; font-weight: 600;">${escapedVal}</a>`
      } else if (field.isLink === 'tel') {
        valHtml = `<a href="tel:${escapedVal.replace(/\s+/g, '')}" style="color: #2563eb; text-decoration: none; font-weight: 600;">${escapedVal}</a>`
      } else if (field.highlight) {
        valHtml = `<span style="font-weight: 700; color: #0f172a;">${escapedVal}</span>`
      }

      const bg = idx % 2 === 0 ? '#ffffff' : '#f8fafc'
      return `
        <tr style="background-color: ${bg};">
          <td style="padding: 12px 16px; font-size: 12px; color: #64748b; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; width: 36%; border-bottom: 1px solid #f1f5f9;">${escapeHtml(field.label)}</td>
          <td style="padding: 12px 16px; font-size: 13.5px; color: #1e293b; border-bottom: 1px solid #f1f5f9; font-weight: 500;">${valHtml}</td>
        </tr>
      `
    })
    .join('')

  const replyMailto = `mailto:${encodeURIComponent(replyEmail)}?subject=${encodeURIComponent(`Re: ${subject}`)}`

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(headline)}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #f1f5f9; padding: 32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 620px; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 32px rgba(15, 23, 42, 0.09); border: 1px solid #e2e8f0;">
          <tr>
            <td style="height: 4px; background: linear-gradient(90deg, #2563eb 0%, #38bdf8 50%, #8b5cf6 100%); line-height: 4px; font-size: 0;">&nbsp;</td>
          </tr>
          <tr>
            <td style="background-color: #070b14; padding: 28px 32px; text-align: left;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <table role="presentation" border="0" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="vertical-align: middle;">
                          <a href="${cleanSiteUrl}" target="_blank" style="text-decoration: none; display: inline-block;">
                            <img src="${logoUrl}" alt="NeelStack" height="34" style="display: block; height: 34px; width: auto; max-height: 34px; border: 0; outline: none; text-decoration: none;" />
                          </a>
                        </td>
                        <td style="vertical-align: middle; padding-left: 12px;">
                          <span style="display: inline-block; font-size: 11px; font-weight: 700; color: #94a3b8; letter-spacing: 0.06em; text-transform: uppercase; border-left: 1px solid #334155; padding-left: 12px;">
                            Technology, Products &amp; AI
                          </span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding-top: 20px;">
                    <span style="display: inline-block; background-color: ${badgeBg}; color: ${badgeText}; border: 1px solid ${badgeBorder}; padding: 5px 14px; border-radius: 9999px; font-size: 11px; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase;">
                      ${escapeHtml(badge)}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td style="padding-top: 12px;">
                    <h1 style="margin: 0; color: #ffffff; font-size: 22px; font-weight: 800; line-height: 1.3; letter-spacing: -0.02em;">
                      ${escapeHtml(headline)}
                    </h1>
                    <p style="margin: 5px 0 0 0; color: #94a3b8; font-size: 13px; line-height: 1.5;">
                      ${escapeHtml(subheadline)}
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 24px 32px 16px 32px;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse: separate; border-spacing: 0; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
                ${fieldsHtml}
              </table>
            </td>
          </tr>
          ${
            messageContent
              ? `
          <tr>
            <td style="padding: 0 32px 24px 32px;">
              <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #2563eb; border-radius: 8px; padding: 18px 20px;">
                <p style="margin: 0 0 8px 0; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: #64748b;">
                  ${escapeHtml(messageHeading)}
                </p>
                <div style="font-size: 14px; line-height: 1.65; color: #1e293b; white-space: pre-wrap; font-family: inherit;">${escapeHtml(messageContent)}</div>
              </div>
            </td>
          </tr>`
              : ''
          }
          <tr>
            <td style="padding: 0 32px 28px 32px; text-align: left;">
              <table role="presentation" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="border-radius: 8px; background-color: #2563eb; box-shadow: 3px 3px 0px #0f172a;">
                    <a href="${replyMailto}" target="_blank" style="display: inline-block; padding: 12px 26px; font-size: 13.5px; font-weight: 700; color: #ffffff; text-decoration: none; border-radius: 8px; font-family: inherit; letter-spacing: 0.01em;">
                      Reply to ${escapeHtml(replyName)} &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 16px 32px; background-color: #f8fafc; border-top: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="font-size: 11px; color: #64748b; line-height: 1.6;">
                    <strong>Submission Time:</strong> ${formattedIst} (IST)<br>
                    <strong>Source IP:</strong> ${escapeHtml(sourceIp)} &bull; <strong>SLA Commitment:</strong> Response within 1 Business Day
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 24px 32px; text-align: center; background-color: #ffffff;">
              <p style="margin: 0; font-size: 11.5px; font-weight: 800; color: #0f172a; letter-spacing: -0.01em;">
                NeelStack Solutions Private Limited
              </p>
              <p style="margin: 4px 0 0 0; font-size: 10.5px; color: #64748b; line-height: 1.55;">
                CIN: U62011UP2026PTC250857 &bull; GSTIN: 09AALCN9356Q1ZA &bull; DPIIT: DIPP278202 &bull; MSME: UDYAM-UP-32-0131171<br>
                Official Channel: <a href="mailto:${CONTACT_EMAIL}" style="color: #2563eb; text-decoration: underline; font-weight: 600;">${CONTACT_EMAIL}</a> &bull; Gorakhpur, UP, India
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function trimField(value, fallback = '') {
  return typeof value === 'string' && value.trim() ? value.trim() : fallback
}

const EMAIL_SPEC_BUILDERS = {
  general(body) {
    const cleanName = trimField(body.name)
    const cleanEmail = trimField(body.email)
    const cleanService = trimField(body.service, 'General Software & AI Inquiry')
    const cleanCompany = trimField(body.company, 'Not provided')
    const cleanPhone = trimField(body.phone, 'Not provided')
    const subject = `NeelStack Inquiry: ${cleanName} (${cleanCompany !== 'Not provided' ? cleanCompany : cleanService})`

    return {
      subject,
      replyEmail: cleanEmail,
      template: {
        badge: 'General Software & AI Inquiry',
        badgeBg: 'rgba(59, 130, 246, 0.15)',
        badgeText: '#60a5fa',
        badgeBorder: 'rgba(59, 130, 246, 0.35)',
        headline: `New Inquiry from ${cleanName}`,
        subheadline: 'Client inquiry received via neelstack.com/contact',
        fields: [
          { label: 'Contact Name', value: cleanName, highlight: true },
          { label: 'Official Email', value: cleanEmail, isLink: 'email' },
          { label: 'Company / Org', value: cleanCompany },
          { label: 'Phone / WhatsApp', value: cleanPhone, isLink: cleanPhone !== 'Not provided' ? 'tel' : undefined },
          { label: 'Service / Requirement', value: cleanService, highlight: true },
        ],
        messageHeading: 'Client Inquiry Details',
        messageContent: trimField(body.message),
        replyEmail: cleanEmail,
        replyName: cleanName,
        subject,
      },
    }
  },

  quote(body) {
    const cleanName = trimField(body.name)
    const cleanEmail = trimField(body.email)
    const cleanProjectType = trimField(body.projectType, 'Custom Software Development')
    const cleanBudget = trimField(body.budget, 'Flexible')
    const cleanTimeline = trimField(body.timeline, 'Flexible')
    const cleanCompany = trimField(body.company, 'Not provided')
    const cleanPhone = trimField(body.phone, 'Not specified')
    const subject = `NeelStack RFQ: ${cleanProjectType} — ${cleanName} (${cleanBudget})`

    return {
      subject,
      replyEmail: cleanEmail,
      template: {
        badge: 'Custom Software & AI Estimate (RFQ)',
        badgeBg: 'rgba(139, 92, 246, 0.15)',
        badgeText: '#c084fc',
        badgeBorder: 'rgba(139, 92, 246, 0.35)',
        headline: `Quote Request: ${cleanProjectType}`,
        subheadline: 'Project proposal request submitted via neelstack.com/request-quote',
        fields: [
          { label: 'Lead Name', value: cleanName, highlight: true },
          { label: 'Email Address', value: cleanEmail, isLink: 'email' },
          { label: 'Company Name', value: cleanCompany },
          { label: 'Phone / WhatsApp', value: cleanPhone, isLink: cleanPhone !== 'Not specified' ? 'tel' : undefined },
          { label: 'Project Scope', value: cleanProjectType, highlight: true },
          { label: 'Budget Estimate', value: cleanBudget, highlight: true },
          { label: 'Target Timeline', value: cleanTimeline },
        ],
        messageHeading: 'Project Scope & Requirements Brief',
        messageContent: trimField(body.description),
        replyEmail: cleanEmail,
        replyName: cleanName,
        subject,
      },
    }
  },

  consultation(body) {
    const cleanName = trimField(body.name)
    const cleanEmail = trimField(body.email)
    const cleanPhone = trimField(body.phone, 'Not provided')
    const subject = `NeelStack Consultation: Call Request from ${cleanName}`

    return {
      subject,
      replyEmail: cleanEmail,
      template: {
        badge: '100% Free Strategy Session',
        badgeBg: 'rgba(16, 185, 129, 0.15)',
        badgeText: '#34d399',
        badgeBorder: 'rgba(16, 185, 129, 0.35)',
        headline: `Strategy Session: ${cleanName}`,
        subheadline: '20-minute architecture discussion booked via neelstack.com/book-consultation',
        fields: [
          { label: 'Full Name', value: cleanName, highlight: true },
          { label: 'Email Address', value: cleanEmail, isLink: 'email' },
          { label: 'Phone / WhatsApp', value: cleanPhone, isLink: cleanPhone !== 'Not provided' ? 'tel' : undefined },
          { label: 'Session Type', value: '20-Min Free Engineering Call (Google Meet / Zoom)' },
          { label: 'Time Window', value: 'Mon – Sat, 9 AM – 7 PM IST' },
        ],
        messageHeading: 'Discussion Topic / Architecture Question',
        messageContent: trimField(body.topic),
        replyEmail: cleanEmail,
        replyName: cleanName,
        subject,
      },
    }
  },

  dhruvaos(body) {
    const cleanName = trimField(body.name)
    const cleanEmail = trimField(body.email)
    const cleanInstitution = trimField(body.institutionName, 'Educational Institution')
    const cleanRole = trimField(body.role, 'Institution Leader')
    const cleanInstitutionType = trimField(body.institutionType, 'K-12 School')
    const cleanCity = trimField(body.city, 'Not specified')
    const cleanPhone = trimField(body.phone, 'Not provided')
    const subject = `DhruvaOS Pilot Lead: ${cleanInstitution} (${cleanName}, ${cleanRole})`

    return {
      subject,
      replyEmail: cleanEmail,
      template: {
        badge: 'DhruvaOS Institutional Pilot Program',
        badgeBg: 'rgba(16, 185, 129, 0.15)',
        badgeText: '#34d399',
        badgeBorder: 'rgba(16, 185, 129, 0.35)',
        headline: 'New Institutional Pilot Application',
        subheadline: 'School onboarding inquiry submitted for DhruvaOS',
        fields: [
          { label: 'Institution Name', value: cleanInstitution, highlight: true },
          { label: 'Leader / Contact', value: `${cleanName} (${cleanRole})`, highlight: true },
          { label: 'Campus Location / City', value: cleanCity, highlight: true },
          { label: 'Official Email', value: cleanEmail, isLink: 'email' },
          { label: 'Phone / WhatsApp', value: cleanPhone, isLink: cleanPhone !== 'Not provided' ? 'tel' : undefined },
          { label: 'Institution Type / Board', value: cleanInstitutionType },
        ],
        messageHeading: 'Campus Setup, Software & Migration Requirements',
        messageContent: trimField(body.message),
        replyEmail: cleanEmail,
        replyName: cleanName,
        subject,
      },
    }
  },

  newsletter(body) {
    const cleanEmail = trimField(body.email)
    const subject = `NeelStack Newsletter Signup: ${cleanEmail}`

    return {
      subject,
      replyEmail: cleanEmail,
      template: {
        badge: 'Engineering Insights Subscription',
        badgeBg: 'rgba(59, 130, 246, 0.15)',
        badgeText: '#60a5fa',
        badgeBorder: 'rgba(59, 130, 246, 0.35)',
        headline: 'New Newsletter Subscriber',
        subheadline: 'Subscription submitted via neelstack.com footer newsletter form',
        fields: [
          { label: 'Subscriber Email', value: cleanEmail, isLink: 'email', highlight: true },
          { label: 'Feed', value: 'Monthly Engineering & AI Insights' },
        ],
        messageHeading: '',
        messageContent: '',
        replyEmail: cleanEmail,
        replyName: cleanEmail,
        subject,
      },
    }
  },
}

async function defaultValidatePayload(payload) {
  if (!cachedValidatorPromise) {
    const dynamicPath = './validation.mjs'
    cachedValidatorPromise = import(dynamicPath).then((mod) => mod.validateLeadSubmissionPayload)
  }
  const validate = await cachedValidatorPromise
  return validate(payload)
}

async function sendViaResend({ apiKey, from, to, replyTo, subject, html, fetchImpl = globalThis.fetch }) {
  const response = await fetchImpl('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: replyTo,
      subject,
      html,
    }),
  })

  if (!response.ok) {
    const errorText = await response.text().catch(() => '')
    throw new Error(`Resend HTTP ${response.status}: ${errorText || 'Unknown error'}`)
  }

  return response.json().catch(() => ({}))
}

function jsonResponse(statusCode, payload, extraHeaders = {}) {
  // Note: Access-Control-Allow-* headers are managed by AWS Lambda Function URL CORS configuration
  // and must not be duplicated here to prevent multi-value CORS rejections in browsers.
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
    body: JSON.stringify(payload),
  }
}

export function createHandler({
  validatePayload = defaultValidatePayload,
  sendEmail = sendViaResend,
  getResendApiKey = () => process.env.RESEND_API_KEY?.trim() || '',
  getAllowedOriginsFn = getAllowedOrigins,
  siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_SITE_URL,
  senderEmail = process.env.CONTACT_SENDER_EMAIL?.trim() || DEFAULT_SENDER_EMAIL,
  receiverEmail = process.env.CONTACT_RECEIVER_EMAIL?.trim() || CONTACT_EMAIL,
  fetchImpl = globalThis.fetch,
} = {}) {
  const localRateLimitMap = new Map()

  return async function handler(event) {
    const method = (event?.requestContext?.http?.method || event?.httpMethod || 'GET').toUpperCase()

    if (method === 'GET' || method === 'HEAD') {
      return jsonResponse(200, { ok: true, status: 'ready' })
    }

    if (method !== 'POST') {
      return jsonResponse(405, { error: 'Method not allowed.' })
    }

    const origin = getHeader(event?.headers, 'origin')
    const allowedOrigins = getAllowedOriginsFn()
    if (allowedOrigins.length > 0 && !isAllowedOrigin(origin, allowedOrigins)) {
      return jsonResponse(403, { error: 'Origin not allowed.' })
    }

    const rawBody = event?.isBase64Encoded
      ? Buffer.from(event.body || '', 'base64').toString('utf8')
      : String(event?.body || '')

    if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
      return jsonResponse(413, { error: 'Request body too large. Maximum allowed size is 16KB.' })
    }

    const sourceIp =
      event?.requestContext?.http?.sourceIp ||
      getHeader(event?.headers, 'x-forwarded-for').split(',')[0]?.trim() ||
      'unknown'

    const limiter = checkRateLimit(sourceIp, localRateLimitMap)
    if (!limiter.allowed) {
      return jsonResponse(429, { error: 'Too many requests. Please try again in a minute.' })
    }

    let parsedBody
    try {
      parsedBody = JSON.parse(rawBody)
    } catch {
      return jsonResponse(400, { error: 'Invalid JSON request body.' })
    }

    if (!parsedBody || typeof parsedBody !== 'object' || Array.isArray(parsedBody)) {
      return jsonResponse(400, { error: 'Invalid request payload.' })
    }

    if (
      (typeof parsedBody.website === 'string' && parsedBody.website.trim().length > 0) ||
      (typeof parsedBody.honeypot === 'string' && parsedBody.honeypot.trim().length > 0)
    ) {
      return jsonResponse(400, { error: 'Invalid submission.' })
    }

    const validation = await validatePayload(parsedBody)
    if (!validation.isValid) {
      return jsonResponse(400, { error: validation.error || 'Please verify your form fields and try again.' })
    }

    const specBuilder = EMAIL_SPEC_BUILDERS[String(parsedBody.type || '').trim()]
    if (!specBuilder) {
      return jsonResponse(400, { error: 'Unsupported inquiry type specified.' })
    }

    const apiKey = getResendApiKey()
    if (!apiKey) {
      console.error('[neelstack-contact-mailer] Missing RESEND_API_KEY environment variable.')
      return jsonResponse(503, {
        error: `Email relay is not configured yet. Please email ${CONTACT_EMAIL} directly.`,
      })
    }

    const spec = specBuilder(parsedBody)
    const html = renderBrandedEmail({
      ...spec.template,
      sourceIp,
      siteUrl,
    })

    try {
      await sendEmail({
        apiKey,
        from: senderEmail,
        to: receiverEmail,
        replyTo: spec.replyEmail,
        subject: spec.subject,
        html,
        fetchImpl,
      })

      return jsonResponse(200, { success: true })
    } catch (error) {
      console.error('[neelstack-contact-mailer] Resend dispatch failed:', error?.message || error)
      return jsonResponse(502, {
        error: `Failed to deliver inquiry notification. Please email ${CONTACT_EMAIL} directly.`,
      })
    }
  }
}

export const handler = createHandler()
