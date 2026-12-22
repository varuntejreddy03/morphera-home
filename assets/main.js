// Morphera Home v2 — menu, reveal-on-scroll, WhatsApp enquiry form.
document.documentElement.classList.add('js');

// Mobile menu
var burger = document.querySelector('.burger');
var menu = document.querySelector('.mobile-menu');
if (burger && menu) {
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      menu.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      menu.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      burger.focus();
    }
  });
}

// Reveal on scroll (skipped for reduced motion)
var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var revealEls = document.querySelectorAll('.rv');
if (reduced || !('IntersectionObserver' in window)) {
  revealEls.forEach(function (el) { el.classList.add('in'); });
} else {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(function (el) { io.observe(el); });
}

// Contact form -> WhatsApp (nothing is stored on this website)
var form = document.getElementById('enquiry-form');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('f-name').value.trim();
    var product = document.getElementById('f-product').value;
    var size = document.getElementById('f-size').value.trim();
    var message = document.getElementById('f-message').value.trim();
    var lines = ['Hi Morphera Home, I have an enquiry.'];
    if (name) lines.push('Name: ' + name);
    lines.push('Product: ' + product);
    if (size) lines.push('Air fryer / basket size: ' + size);
    if (message) lines.push('Message: ' + message);
    var url = 'https://wa.me/919059878774?text=' + encodeURIComponent(lines.join('\n'));
    window.open(url, '_blank', 'noopener');
  });
}

// Footer year
var yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
