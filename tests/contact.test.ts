import test from 'node:test'
import assert from 'node:assert/strict'
import { POST } from '../app/api/contact/route'

test('contact accepts only validated messages and uses a fixed destination', async t=>{
  const original = process.env
  process.env = {...original, RESEND_API_KEY:'', CONTACT_FROM:''}
  t.after(()=>{process.env=original})
  const visitor = {name:'Visitor',email:'visitor@example.com',message:'Hello Jawwad'}
  function post(fields = {}, type='application/json',site='same-origin') {
    return POST(new Request('http://localhost/api/contact', {
      method:'POST', body:JSON.stringify({...visitor,...fields}),
      headers:{'content-type':type,'sec-fetch-site':site}
    }))
  }
  const send = t.mock.method(globalThis,'fetch',async (_url:unknown,options:RequestInit)=>{
    const payload = JSON.parse(String(options.body))
    assert.deepEqual(payload.to,['karimjawwad09@gmail.com'])
    assert.equal(payload.reply_to,visitor.email)
    assert.match(payload.text,/Hello Jawwad/)
    return Response.json({id:'mock'})
  })
  assert.equal((await post()).status,503)
  process.env.RESEND_API_KEY='mock'
  process.env.CONTACT_FROM='test@example.com'
  assert.equal((await post({},'text/plain')).status,415)
  assert.equal((await post({},'application/json','cross-site')).status,403)
  for (const data of [{email:'bad'},{message:' '},{name:' '},{website:'spam'},{message:'x'.repeat(1501)}]) {
    assert.equal((await post(data)).status,400)
  }
  assert.equal((await post({unused:'x'.repeat(16000)})).status,413)
  assert.equal(send.mock.callCount(),0)
  const response = await post({to:'untrusted@example.com'})
  assert.equal(response.status,200)
  assert.deepEqual(await response.json(),{accepted:true})
  send.mock.mockImplementation(async ()=>Response.json({message:'provider error'},{status:500}))
  assert.equal((await post()).status,502)
  await post()
  assert.equal((await post()).status,429)
  assert.equal(send.mock.callCount(),3)
})
