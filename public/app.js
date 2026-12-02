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
