const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Where contact form messages are delivered. Set CONTACT_EMAIL on the host.
const CONTACT_EMAIL = process.env.CONTACT_EMAIL || 'mahmoudsherif553@gmail.com';

app.use(express.json({ limit: '100kb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

// Contact form: forwards the message to the company inbox through FormSubmit.
app.post('/api/contact', async (req, res) => {
  const { name, contact, message } = req.body || {};
  if (!name || !contact || !message ||
      typeof name !== 'string' || typeof contact !== 'string' || typeof message !== 'string' ||
      name.length > 200 || contact.length > 200 || message.length > 5000) {
    return res.status(400).json({ ok: false, error: 'invalid_input' });
  }
  try {
    const forward = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_EMAIL)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        name,
        contact,
        message,
        _subject: `رسالة جديدة من موقع Nexora - ${name}`,
        _template: 'table',
        _captcha: 'false'
      })
    });
    if (!forward.ok) {
      return res.status(502).json({ ok: false, error: 'forward_failed' });
    }
    res.json({ ok: true });
  } catch (err) {
    res.status(502).json({ ok: false, error: 'forward_failed' });
  }
});

app.listen(PORT, () => {
  console.log(`Nexora site listening on port ${PORT}`);
});
