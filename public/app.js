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
    // FormSubmit blocks server-side calls, so the browser posts directly.
    var res = await fetch('https://formsubmit.co/ajax/nexorateam782@gmail.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        name: name,
        contact: contact,
        message: message,
        _subject: 'رسالة جديدة من موقع Nexora - ' + name,
        _template: 'table',
        _captcha: 'false'
      })
    });
    var data = await res.json();
    if (res.ok && (data.success === 'true' || data.success === true || (data.message || '').indexOf('Activation') !== -1)) {
      statusEl.classList.add('ok');
      statusEl.textContent = 'وصلتنا رسالتك. هنرد عليك في أقرب وقت.';
      form.reset();
    } else {
      throw new Error('send failed');
    }
  } catch (err) {
    statusEl.classList.add('err');
    statusEl.textContent = 'حصلت مشكلة في الإرسال. جرب تاني أو كلمنا على واتساب.';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'ابعت الرسالة';
  }
});
