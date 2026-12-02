document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav
var navToggle = document.getElementById('navToggle');
var navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', function () {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(function (a) {
  a.addEventListener('click', function () { navLinks.classList.remove('open'); });
});

// Reveal on scroll
document.body.classList.add('nx-anim');
var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.card, .step, .work, .pay-method').forEach(function (el) {
  observer.observe(el);
});

// Contact form
var form = document.getElementById('contactForm');
var statusEl = document.getElementById('formStatus');
var submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', async function (e) {
  e.preventDefault();
  statusEl.className = 'form-status';
  statusEl.textContent = '';

  var name = form.name.value.trim();
  var contact = form.contact.value.trim();
  var message = form.message.value.trim();

  if (!name || !contact || !message) {
    statusEl.classList.add('err');
    statusEl.textContent = 'املأ الخانات التلاتة الأول.';
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'بنبعت...';

  try {
    // Submissions go to the company's Google Form (visible in Google Forms/Sheets).
    var params = new URLSearchParams();
    params.append('entry.317950186', name);
    params.append('entry.823015468', contact);
    params.append('entry.2038053109', message);
    await fetch('https://docs.google.com/forms/d/e/1FAIpQLSfGn9xY6Xcd6JM8j6Z1gkePGK3jy4oFJVYifyw61yLm7mTT-Q/formResponse', {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString()
    });
    // no-cors gives an opaque response; reaching here means the request went out.
    statusEl.classList.add('ok');
    statusEl.textContent = 'وصلتنا رسالتك. هنرد عليك في أقرب وقت.';
    form.reset();
  } catch (err) {
    statusEl.classList.add('err');
    statusEl.textContent = 'حصلت مشكلة في الإرسال. جرب تاني أو كلمنا على واتساب.';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'ابعت الرسالة';
  }
});

// Anonymous usage counters (no cookies, no IP, no personal data):
// random visitor id kept in localStorage, event type, device class, referrer host.
(function () {
  var vid;
  try {
    vid = localStorage.getItem('nx_vid');
    if (!vid) {
      vid = Math.random().toString(36).slice(2, 12) + Date.now().toString(36);
      localStorage.setItem('nx_vid', vid);
    }
  } catch (e) { vid = ''; }
  var w = window.innerWidth;
  var device = w < 720 ? 'mobile' : (w < 1100 ? 'tablet' : 'desktop');
  var ref = '';
  try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
  if (ref === location.hostname) ref = '';
  function track(type) {
    try {
      var q = new URLSearchParams({ type: type, vid: vid, device: device, ref: ref, page: location.pathname });
      fetch('/api/track?' + q.toString(), { keepalive: true }).catch(function () {});
    } catch (e) {}
  }
  track('visit');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('wa.me') !== -1) track('whatsapp_click');
    else if (a.classList.contains('nav-cta') || a.classList.contains('btn-small')) track('cta_click');
  });
  var f = document.getElementById('contactForm');
  if (f) f.addEventListener('submit', function () { setTimeout(function () {
    if (document.getElementById('formStatus').classList.contains('ok')) track('form_submit');
  }, 1500); });
})();
