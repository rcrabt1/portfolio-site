const TO_EMAIL = 'iryancrabtree@gmail.com'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  const { name, email, message } = req.body || {}

  if (!name || !email || !message) {
    res.status(400).json({ error: 'Missing name, email, or message' })
    return
  }

  const resendRes = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'ryancrabtree.me Contact Form <onboarding@resend.dev>',
      to: TO_EMAIL,
      reply_to: email,
      subject: `New contact form message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    }),
  })

  if (!resendRes.ok) {
    const detail = await resendRes.text()
    res.status(502).json({ error: 'Failed to send email', detail })
    return
  }

  res.status(200).json({ success: true })
}
