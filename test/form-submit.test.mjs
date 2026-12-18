import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { buildMailtoUrl, submitLeadForm } from '../lib/form-submit.ts'

describe('Static Form Submission Helper', () => {
  it('buildMailtoUrl should encode subject and form fields for contact@neelstack.com', () => {
    const url = buildMailtoUrl({
      type: 'quote',
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      projectType: 'Custom Software & ERP Development',
      budget: '$10k - $25k',
    })

    assert.ok(url.startsWith('mailto:contact@neelstack.com?subject='))
    assert.match(url, /NeelStack%20Quote%20Request/)
    assert.match(url, /ada%40example\.com/)
  })

  it('submitLeadForm should return mailto mode when NEXT_PUBLIC_FORM_ENDPOINT is unset', async () => {
    const prev = process.env.NEXT_PUBLIC_FORM_ENDPOINT
    delete process.env.NEXT_PUBLIC_FORM_ENDPOINT
    try {
      const res = await submitLeadForm({
        type: 'general',
        name: 'Test User',
        email: 'test@example.com',
        message: 'Hello',
      })
      assert.deepEqual(res, { ok: true, mode: 'mailto' })
    } finally {
      if (prev !== undefined) process.env.NEXT_PUBLIC_FORM_ENDPOINT = prev
    }
  })

  it('submitLeadForm should post JSON when NEXT_PUBLIC_FORM_ENDPOINT is configured', async () => {
    const prevEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT
    const prevKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY
    const prevFetch = globalThis.fetch
    let capturedUrl = ''
    let capturedBody = null

    process.env.NEXT_PUBLIC_FORM_ENDPOINT = 'https://api.web3forms.com/submit'
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY = 'public_test_key'
    globalThis.fetch = async (url, init) => {
      capturedUrl = String(url)
      capturedBody = JSON.parse(String(init?.body || '{}'))
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    try {
      const res = await submitLeadForm({
        type: 'consultation',
        name: 'Shyam User',
        email: 'shyam@example.com',
        topic: 'Architecture call',
      })
      assert.deepEqual(res, { ok: true, mode: 'endpoint' })
      assert.equal(capturedUrl, 'https://api.web3forms.com/submit')
      assert.equal(capturedBody.access_key, 'public_test_key')
      assert.equal(capturedBody.from_name, 'Shyam User')

      // Spoofed/non-Web3Forms hosts mentioning web3forms.com in query or path must NOT receive access_key
      capturedBody = null
      process.env.NEXT_PUBLIC_FORM_ENDPOINT = 'https://evil.example/?next=https://web3forms.com/submit'
      await submitLeadForm({
        type: 'consultation',
        name: 'Shyam User',
        email: 'shyam@example.com',
        topic: 'Spoof test',
      })
      assert.equal(capturedBody.access_key, undefined)
    } finally {
      globalThis.fetch = prevFetch
      if (prevEndpoint === undefined) delete process.env.NEXT_PUBLIC_FORM_ENDPOINT
      else process.env.NEXT_PUBLIC_FORM_ENDPOINT = prevEndpoint
      if (prevKey === undefined) delete process.env.NEXT_PUBLIC_WEB3FORMS_KEY
      else process.env.NEXT_PUBLIC_WEB3FORMS_KEY = prevKey
    }
  })
})
