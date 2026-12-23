import { Resend } from 'resend'
import { email as recipient } from '@/lib/profile'

const attempts = new Map<string,{count:number,until:number}>()
function failure(status:number) {
  return Response.json({accepted:false}, {status,headers:{'Cache-Control':'no-store'}})
}

export async function POST(request: Request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) return failure(415)
  if (request.headers.get('sec-fetch-site') === 'cross-site') return failure(403)
  if (Number(request.headers.get('content-length')) > 16000) return failure(413)
  const body = await request.json().catch(()=>null)
  if (!body || typeof body !== 'object') return failure(400)
  const {name,email,message,website} = body
  if (website || ![name,email,message].every(value=>typeof value === 'string' && value.trim()) ||
      name.length>80 || email.length>254 || message.length>1500 ||
      /[\r\n]/.test(name) || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) return failure(400)

  const {RESEND_API_KEY,CONTACT_FROM} = process.env
  if (!RESEND_API_KEY || !CONTACT_FROM) return failure(503)

  // Per-instance throttling. Never allow a visitor to set the recipient.
  const now = Date.now()
  for (const [ip,record] of attempts) if (record.until < now) attempts.delete(ip)
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 'local'
  const record = attempts.get(ip) ?? {count:0,until:now+60000}
  if (++record.count>3) return failure(429)
  attempts.set(ip,record)
  try {
    const resend = new Resend(RESEND_API_KEY)
    const {data,error} = await resend.emails.send({
      from:CONTACT_FROM, to:[recipient], replyTo:email,
      subject:'Portfolio inquiry from ' + name.trim(),
      text:name.trim() + ' <' + email + '>\n\n' + message.trim(),
    })
    if (!error && data?.id) return Response.json({accepted:true})
  } catch {
    // The visitor retains the draft for the email fallback.
  }
  return failure(502)
}
