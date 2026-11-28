import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const body = req.body as Record<string, unknown> | undefined;
  if (typeof body?.website === 'string' && body.website.trim()) return res.status(200).json({ ok: true });

  const { name, email, message } = body ?? {};
  const validEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  if (
    typeof name !== 'string' || !name.trim() || name.length > 100 ||
    typeof email !== 'string' || !validEmail(email) ||
    typeof message !== 'string' || !message.trim() || message.length > 2000
  ) return res.status(400).json({ error: 'Invalid form data' });

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !recipient) return res.status(502).json({ error: 'Email service is not configured' });

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'Portfolio <onboarding@resend.dev>',
        to: [recipient],
        reply_to: email,
        subject: `New portfolio message from ${name.trim()}`,
        text: `Name: ${name.trim()}\nEmail: ${email}\n\n${message.trim()}`,
      }),
    });
    if (!response.ok) return res.status(502).json({ error: 'Email provider request failed' });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: 'Email provider request failed' });
  }
}
