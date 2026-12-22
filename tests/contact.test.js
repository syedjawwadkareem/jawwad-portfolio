import test from 'node:test'
import assert from 'node:assert/strict'
import contact from '../api/contact.js'

test('contact form accepts only a validated message for the portfolio owner', async t => {
  const request = {
    headers: { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' },
    method: 'POST',
    body: { name: 'Visitor', email: 'visitor@example.com', message: 'Hello Jawwad' },
  }
  const response = {
    setHeader() {},
    status(code) { this.code = code; return this },
    json(result) { this.result = result },
    end() {},
  }
  const original = process.env
  process.env = {...original, RESEND_API_KEY: '', CONTACT_FROM: ''}
  t.after(() => { process.env = original })
  const send = t.mock.method(globalThis, 'fetch', async (url, options) => {
    const payload = JSON.parse(options.body)
    assert.deepEqual(payload.to, ['karimjawwad09@gmail.com'])
    assert.equal(payload.reply_to, request.body.email)
    assert.match(payload.text, /Hello Jawwad/)
    return Response.json({id:'test'})
  })
  await contact(request, response)
  assert.equal(response.code, 503)
  process.env.RESEND_API_KEY = 'mock'
  process.env.CONTACT_FROM = 'test@example.com'
  for (const fields of [{email:'bad'}, {name:' '}, {message:' '}, {website:'spam'}, {message:'x'.repeat(1501)}]) {
    await contact({...request, body:{...request.body, ...fields}}, response)
    assert.equal(response.code, 400)
  }
  await contact({...request, method:'GET'}, response)
  assert.equal(response.code, 405)
  assert.equal(send.mock.callCount(), 0)
  await contact(request, response)
  assert.equal(response.code, 200)
  assert.equal(response.result.accepted, true)
  send.mock.mockImplementation(async () => new Response(null, {status:500}))
  await contact(request, response)
  assert.equal(response.code, 502)
  await contact(request, response)
  await contact(request, response)
  assert.equal(response.code, 429)
  assert.equal(send.mock.callCount(), 3)
})
