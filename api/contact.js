// Vercel serverless version of POST /api/contact (same behavior as server.js).
const CONTACT_EMAIL = process.env.CONTACT_EMAIL || 'nexorateam782@gmail.com';

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  }
  const { name, contact, message } = req.body || {};
  if (!name || !contact || !message ||
      typeof name !== 'string' || typeof contact !== 'string' || typeof message !== 'string' ||
      name.length > 200 || contact.length > 200 || message.length > 5000) {
    return res.status(400).json({ ok: false, error: 'invalid_input' });
  }
  try {
    const forward = await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(CONTACT_EMAIL), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        name,
        contact,
        message,
        _subject: 'رسالة جديدة من موقع Nexora - ' + name,
        _template: 'table',
        _captcha: 'false'
      })
    });
    if (!forward.ok) {
      const body = await forward.text().catch(() => '');
      return res.status(502).json({ ok: false, error: 'forward_failed', fs_status: forward.status, fs_body: body.slice(0, 300) });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(502).json({ ok: false, error: 'forward_failed' });
  }
};
