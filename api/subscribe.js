import { put } from '@vercel/blob';
export default async function handler(req, res) {
  const origin = req.headers.origin || '';
  const allowed = ['https://wealthdelay.com', 'https://www.wealthdelay.com'];
  if (allowed.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Vary', 'Origin');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).end();

  const { email, result, scenario } = req.body || {};

  if (!email || typeof email !== 'string') {
    return res.status(400).json({ error: 'email required' });
  }
  const emailTrimmed = email.trim().slice(0, 254);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    return res.status(400).json({ error: 'invalid email' });
  }

  const VALID_SCENARIOS = ['habit', 'purchase', 'debt', 'invest'];
  const scenarioSafe = VALID_SCENARIOS.includes(scenario) ? scenario : 'unknown';
  const resultSafe = typeof result === 'string'
    ? result.replace(/<[^>]*>/g, '').slice(0, 50)
    : '';

  // 2026-10-22: leads were only console.logged (Hobby keeps logs 1 h → every lead was lost). Now each lead is saved as
  // one private file in Vercel Blob (free on Hobby, no extra account). Needs BLOB_READ_WRITE_TOKEN, which Vercel adds
  // automatically when a Blob store is connected to this project. Export: list the leads/ prefix.
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      await put(`leads/${Date.now()}.json`,
        JSON.stringify({ email: emailTrimmed, result: resultSafe, scenario: scenarioSafe, at: new Date().toISOString() }),
        { access: 'private', addRandomSuffix: true, contentType: 'application/json' });
    } catch (e) {
      console.error(`BLOB error | ${e.message}`);
    }
  }
  console.log(`LEAD | ${scenarioSafe} | ${new Date().toISOString()}`);   // no email in logs (privacy)
  res.status(200).json({ ok: true });
}
