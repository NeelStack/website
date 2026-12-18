export interface LeadSubmissionResult {
  ok: boolean
  mode: 'endpoint' | 'mailto'
}

const CONTACT_EMAIL = 'contact@neelstack.com'

function buildMailtoSubject(payload: Record<string, string>): string {
  const sender = payload.name || 'Website Visitor'
  switch (payload.type) {
    case 'dhruvaos':
      return `DhruvaOS Pilot Inquiry: ${payload.institutionName || sender}`
    case 'quote':
      return `NeelStack Quote Request: ${payload.projectType || sender}`
    case 'consultation':
      return `NeelStack Consultation Request: ${sender}`
    case 'newsletter':
      return `NeelStack Newsletter Subscription: ${payload.email || sender}`
    default:
      return `NeelStack Inquiry: ${sender}${payload.service ? ` (${payload.service})` : ''}`
  }
}

export function buildMailtoUrl(payload: Record<string, string>): string {
  const subject = buildMailtoSubject(payload)
  const lines = Object.entries(payload)
    .filter(([, value]) => Boolean(value && value.trim()))
    .map(([key, value]) => `${key}: ${value}`)
  const body = lines.join('\n').slice(0, 1500)
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/**
 * Submits website lead/contact forms cleanly on static S3 + CloudFront hosting.
 * Uses NEXT_PUBLIC_FORM_ENDPOINT when configured (supporting standard JSON endpoints
 * such as Web3Forms, Formspree, or a custom webhook), and falls back to a pre-filled
 * mailto draft when no external form endpoint is configured.
 */
export async function submitLeadForm(payload: Record<string, string>): Promise<LeadSubmissionResult> {
  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim()

  if (!endpoint) {
    const mailtoUrl = buildMailtoUrl(payload)
    if (typeof window !== 'undefined') {
      window.location.href = mailtoUrl
    }
    return { ok: true, mode: 'mailto' }
  }

  const requestBody: Record<string, string> = {
    ...payload,
    _subject: buildMailtoSubject(payload),
  }

  const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim()
  if (endpoint.includes('web3forms.com') && web3FormsKey && !requestBody.access_key) {
    requestBody.access_key = web3FormsKey
    requestBody.subject = requestBody._subject
    if (payload.name) {
      requestBody.from_name = payload.name
    }
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(requestBody),
  })

  const data = (await response.json().catch(() => ({}))) as {
    error?: string
    message?: string
    success?: boolean
  }

  if (!response.ok || data.success === false) {
    throw new Error(
      data.error ||
        data.message ||
        `Unable to submit automatically. Please email ${CONTACT_EMAIL} directly.`
    )
  }

  return { ok: true, mode: 'endpoint' }
}
