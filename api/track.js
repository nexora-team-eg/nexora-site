// Anonymous usage counter. Forwards a whitelisted event to the Apps Script
// (stored in the "Visits" sheet). No IP or personal data is stored.
const TYPES = ['visit', 'whatsapp_click', 'cta_click', 'form_submit'];
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const url = process.env.ADMIN_API_URL;
  const q = req.query || {};
  if (!url || TYPES.indexOf(q.type) === -1) return res.status(204).end();
  const clean = (v, n) => String(v || '').slice(0, n);
  const ua = String(req.headers['user-agent'] || '');
  if (/bot|crawl|spider|preview|monitor/i.test(ua)) return res.status(204).end();
  const params = new URLSearchParams({
    track: '1',
    type: q.type,
    vid: clean(q.vid, 40),
    device: clean(q.device, 10),
    ref: clean(q.ref, 80),
    page: clean(q.page, 60)
  });
  try {
    await fetch(url + '?' + params.toString(), { redirect: 'follow' });
  } catch (e) {}
  return res.status(204).end();
};
