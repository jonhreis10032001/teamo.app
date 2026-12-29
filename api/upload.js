import { put } from '@vercel/blob';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method not allowed' });
    return;
  }

  try {
    const { name, type, data } = req.body || {};
    if (!data) {
      res.status(400).json({ error: 'missing file data' });
      return;
    }
    const buffer = Buffer.from(data, 'base64');
    const safeName = String(name || 'foto').replace(/[^a-zA-Z0-9._-]+/g, '-');
    const blob = await put(`teamo/${Date.now()}-${safeName}`, buffer, {
      access: 'public',
      contentType: type || 'application/octet-stream',
    });
    res.status(200).json({ url: blob.url });
  } catch (err) {
    res.status(500).json({ error: String(err && err.message || err) });
  }
}
