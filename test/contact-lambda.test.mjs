import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { createHandler, escapeHtml, isAllowedOrigin, renderBrandedEmail } from '../infra/aws/contact-lambda/index.mjs'
import { validateLeadSubmissionPayload } from '../lib/validation.ts'

describe('AWS Contact Lambda Origin & Template Security', () => {
  it('isAllowedOrigin strictly validates scheme + host and rejects substring spoofs', () => {
    const origins = ['https://neelstack.com', 'https://www.neelstack.com', 'https://d2o8ztcvn6pd58.cloudfront.net']
    assert.equal(isAllowedOrigin('https://neelstack.com', origins), true)
    assert.equal(isAllowedOrigin('https://www.neelstack.com', origins), true)
    assert.equal(isAllowedOrigin('https://d2o8ztcvn6pd58.cloudfront.net', origins), true)

    assert.equal(isAllowedOrigin('https://neelstack.com.evil.example', origins), false)
    assert.equal(isAllowedOrigin('https://evil.example/?next=https://neelstack.com', origins), false)
    assert.equal(isAllowedOrigin('http://neelstack.com', origins), false)
    assert.equal(isAllowedOrigin('', origins), false)
  })

  it('escapeHtml escapes HTML injection characters before rendering emails', () => {
    const escaped = escapeHtml('<script>alert("xss")</script> & \'test\'')
    assert.equal(escaped, '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#039;test&#039;')
  })

  it('renderBrandedEmail formats lead rows cleanly without raw script markup', () => {
    const html = renderBrandedEmail({
      badge: 'RFQ',
      badgeBg: '#111',
      badgeText: '#fff',
      badgeBorder: '#333',
      headline: 'Quote Request: AI Systems',
      subheadline: 'Submitted via neelstack.com/request-quote',
      fields: [
        { label: 'Lead Name', value: 'Aarav Patel', highlight: true },
        { label: 'Email', value: 'aarav@acme.in', isLink: 'email' },
      ],
      messageHeading: 'Requirements',
      messageContent: 'Build <RAG> pipeline for internal policy docs.',
      replyEmail: 'aarav@acme.in',
      replyName: 'Aarav Patel',
      subject: 'NeelStack RFQ',
      sourceIp: '203.0.113.10',
    })

    assert.match(html, /NeelStack Solutions Private Limited/)
    assert.match(html, /Build &lt;RAG&gt; pipeline/)
    assert.match(html, /203\.0\.113\.10/)
  })
})

describe('AWS Contact Lambda Request Handler', () => {
  it('rejects disallowed or missing Origin headers with 403', async () => {
    const handler = createHandler({ validatePayload: validateLeadSubmissionPayload })
    const res = await handler({
      requestContext: { http: { method: 'POST', sourceIp: '203.0.113.1' } },
      headers: { origin: 'https://evil-neelstack.com' },
      body: JSON.stringify({ type: 'newsletter', email: 'real@company.com' }),
    })
    assert.equal(res.statusCode, 403)
  })

  it('rejects spoofed gibberish & typo emails on the server before calling Resend', async () => {
    let sentCount = 0
    const handler = createHandler({
      validatePayload: validateLeadSubmissionPayload,
      getResendApiKey: () => 're_test_123',
      sendEmail: async () => {
        sentCount += 1
      },
    })

    const res = await handler({
      requestContext: { http: { method: 'POST', sourceIp: '203.0.113.2' } },
      headers: { origin: 'https://neelstack.com' },
      body: JSON.stringify({
        type: 'quote',
        name: 'zqa zaazq',
        email: 'wpwojdcuimom@gmial.com',
        company: 'qazq',
        phone: 'Not specified',
        projectType: 'AI Systems & Autonomous Agents',
        description: 'zaqzaqzqa',
      }),
    })

    assert.equal(res.statusCode, 400)
    assert.equal(sentCount, 0)
  })

  it('returns 503 cleanly when RESEND_API_KEY is not configured', async () => {
    const handler = createHandler({
      validatePayload: validateLeadSubmissionPayload,
      getResendApiKey: () => '',
    })

    const res = await handler({
      requestContext: { http: { method: 'POST', sourceIp: '203.0.113.3' } },
      headers: { origin: 'https://neelstack.com' },
      body: JSON.stringify({
        type: 'newsletter',
        email: 'founder@company.com',
      }),
    })

    assert.equal(res.statusCode, 503)
    const json = JSON.parse(res.body)
    assert.match(json.error, /not configured yet/i)
  })

  it('dispatches valid inquiries via Resend with reply_to and returns 200', async () => {
    let capturedEmail = null
    const handler = createHandler({
      validatePayload: validateLeadSubmissionPayload,
      getResendApiKey: () => 're_test_key',
      sendEmail: async (params) => {
        capturedEmail = params
      },
    })

    const res = await handler({
      requestContext: { http: { method: 'POST', sourceIp: '203.0.113.4' } },
      headers: { origin: 'https://d2o8ztcvn6pd58.cloudfront.net' },
      body: JSON.stringify({
        type: 'quote',
        name: 'Aarav Patel',
        email: 'aarav@enterprise.in',
        company: 'Enterprise Labs',
        phone: '+91 98765 43210',
        projectType: 'Custom Software & ERP Development',
        budget: 'INR 5L - 20L',
        timeline: '1 - 3 months',
        description: 'Need custom inventory and GST billing ERP for 4 warehouses.',
      }),
    })

    assert.equal(res.statusCode, 200)
    assert.deepEqual(JSON.parse(res.body), { success: true })
    assert.equal(capturedEmail.replyTo, 'aarav@enterprise.in')
    assert.equal(capturedEmail.to, 'contact@neelstack.com')
    assert.match(capturedEmail.subject, /Aarav Patel/)
    assert.match(capturedEmail.html, /4 warehouses/)
  })

  it('enforces per-IP rate limiting after 5 requests within 60 seconds', async () => {
    const handler = createHandler({
      validatePayload: validateLeadSubmissionPayload,
      getResendApiKey: () => 're_test_key',
      sendEmail: async () => {},
    })

    const makeEvent = () => ({
      requestContext: { http: { method: 'POST', sourceIp: '198.51.100.77' } },
      headers: { origin: 'https://neelstack.com' },
      body: JSON.stringify({ type: 'newsletter', email: 'lead@company.com' }),
    })

    for (let i = 0; i < 5; i += 1) {
      const okRes = await handler(makeEvent())
      assert.equal(okRes.statusCode, 200)
    }

    const limitedRes = await handler(makeEvent())
    assert.equal(limitedRes.statusCode, 429)
  })
})
