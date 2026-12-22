const attempts = new Map()

export default async function contact(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') return res.status(405).end()
  if (!req.headers['content-type']?.startsWith('application/json')) return res.status(415).end()
  if (req.headers['sec-fetch-site'] === 'cross-site') return res.status(403).end()
  const {name, email, message, website} = req.body ?? {}
  if (website || ![name, email, message].every(value => typeof value === 'string' && value.trim()) ||
      name.length > 80 || email.length > 254 || message.length > 1500 ||
      /[\r\n]/.test(name) || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
    return res.status(400).end()
  }

  const {RESEND_API_KEY, CONTACT_FROM} = process.env
  if (!RESEND_API_KEY || !CONTACT_FROM) return res.status(503).end()

  // Best-effort per-instance throttle. Keep the destination fixed server-side.
  const now = Date.now()
  for (const [ip, record] of attempts) if (record.until < now) attempts.delete(ip)
  const ip = req.headers['x-forwarded-for']?.split(',')[0] || req.socket?.remoteAddress
  const record = attempts.get(ip) || {count: 0, until: now + 60000}
  if (++record.count > 3) return res.status(429).end()
  attempts.set(ip, record)
  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {Authorization: 'Bearer ' + RESEND_API_KEY, 'Content-Type': 'application/json'},
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: ['karimjawwad09@gmail.com'],
        reply_to: email,
        subject: 'Portfolio inquiry from ' + name.trim(),
        text: name.trim() + ' <' + email + '>\n\n' + message.trim(),
      }),
    })
    if (result.ok && (await result.json()).id) return res.status(200).json({accepted: true})
  } catch {
    // Leave the draft intact in the browser if the provider cannot confirm delivery.
  }
  return res.status(502).end()
}
