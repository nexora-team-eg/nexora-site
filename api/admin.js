// Vercel serverless proxy for the admin submissions API.
// The Apps Script web app URL lives in the ADMIN_API_URL env var so it is
// never exposed to the browser; the password itself is checked server-side
// by the Apps Script (it returns ok:false for a wrong key).
module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  }
  const url = process.env.ADMIN_API_URL;
  if (!url) {
    return res.status(500).json({ ok: false, error: 'not_configured' });
  }
  const key = (req.query && req.query.key) || '';
  if (!key || typeof key !== 'string' || key.length > 100) {
    return res.status(401).json({ ok: false, error: 'unauthorized' });
  }
  try {
    const upstream = await fetch(url + '?key=' + encodeURIComponent(key), { redirect: 'follow' });
    const data = await upstream.json();
    return res.status(data && data.ok ? 200 : 401).json(data);
  } catch (err) {
    return res.status(502).json({ ok: false, error: 'upstream' });
  }
};
