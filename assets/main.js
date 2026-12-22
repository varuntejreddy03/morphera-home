// Morphera Home v4 — menu, GSAP motion system, WhatsApp enquiry form.
// Motion rules: transform/opacity only, power3/power4.out, no bounce,
// batch-staggered reveals, loops pause offscreen, reduced-motion = static.
document.documentElement.classList.add('js');

// Give every secondary pill its arrow chip (split-arrow system)
document.querySelectorAll('.arrow-link').forEach(function (a) {
  if (!a.querySelector('.arr')) {
    var chip = document.createElement('span');
    chip.className = 'arr'; chip.setAttribute('aria-hidden', 'true'); chip.textContent = '\u2192';
    a.appendChild(chip);
  }
});

var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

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

// Pause looping animations (marquee, rotating badge) when offscreen
if ('IntersectionObserver' in window) {
  var loopIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      entry.target.classList.toggle('is-paused', !entry.isIntersecting);
    });
  }, { threshold: 0.05 });
  document.querySelectorAll('.marquee, .badge-rot').forEach(function (el) { loopIO.observe(el); });
}

var revealEls = document.querySelectorAll('.rv');

if (!reduced && window.gsap) {
  var gsap = window.gsap;
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

  // Hero entrance — one authored timeline, line-mask headline stagger
  var heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  heroTl
    .from('.nav', { y: -24, autoAlpha: 0, duration: 0.9 }, 0)
    .from('.hero .kicker', { y: 22, autoAlpha: 0, duration: 0.9 }, 0.1)
    .from('.hero h1 .line > span', { yPercent: 112, duration: 1.25, stagger: 0.13 }, 0.18)
    .from('.hero .lede', { y: 28, autoAlpha: 0, duration: 1 }, 0.55)
    .from('.hero-ctas > *', { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 0.7)
    .from('.hero-meta span', { y: 20, autoAlpha: 0, duration: 0.85, stagger: 0.08 }, 0.85)
    .from('.hero-arch', { clipPath: 'inset(100% 0 0 0 round 999px 999px 28px 28px)', duration: 1.35, ease: 'power4.inOut' }, 0.25)
    .from('.hero-arch img', { scale: 1.22, duration: 1.8, ease: 'power3.out' }, 0.25)
    .from('.badge-rot', { scale: 0.6, autoAlpha: 0, duration: 0.9, ease: 'power3.out' }, 1.0)
    .from('.hero-cap', { y: 16, autoAlpha: 0, duration: 0.8 }, 1.05);

  // Subpage head entrance
  if (document.querySelector('.page-head, .detail')) {
    gsap.from('.page-head .kicker, .detail .crumb', { y: 18, autoAlpha: 0, duration: 0.85, ease: 'power3.out' });
    gsap.from('.page-head h1, .detail h1', { y: 44, autoAlpha: 0, duration: 1.1, ease: 'power4.out', delay: 0.1 });
    gsap.from('.page-head .lede, .detail .lede', { y: 26, autoAlpha: 0, duration: 0.95, ease: 'power3.out', delay: 0.3 });
  }

  if (window.ScrollTrigger) {
    // Batch-staggered scroll reveals (CSS .rv is the no-GSAP fallback)
    revealEls.forEach(function (el) { el.style.transition = 'none'; });
    gsap.set(revealEls, { autoAlpha: 0, y: 42 });
    window.ScrollTrigger.batch(revealEls, {
      start: 'top 88%',
      once: true,
      onEnter: function (els) {
        gsap.to(els, {
          autoAlpha: 1, y: 0, duration: 1.05, ease: 'power3.out',
          stagger: 0.09, overwrite: true,
          onComplete: function () { els.forEach(function (el) { el.classList.add('in'); el.style.transition = ''; }); }
        });
      }
    });

    // Gentle image parallax inside clipped frames (scrub, transform only)
    document.querySelectorAll('.panel-img img, .dark-fig img, .detail-fig img').forEach(function (img) {
      gsap.fromTo(img, { yPercent: -4, scale: 1.1 }, {
        yPercent: 4, scale: 1.1, ease: 'none',
        scrollTrigger: { trigger: img.closest('figure, a, div'), start: 'top bottom', end: 'bottom top', scrub: 0.8 }
      });
    });

    // Giant hero word drifts against scroll
    if (document.querySelector('.hero-word')) {
      gsap.to('.hero-word', {
        xPercent: -6, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.8 }
      });
    }

    // Footer wordmark rises in
    if (document.querySelector('.foot-word')) {
      gsap.from('.foot-word', {
        yPercent: 34, autoAlpha: 0, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: 'footer', start: 'top 82%', once: true }
      });
    }

    window.addEventListener('load', function () { window.ScrollTrigger.refresh(); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { window.ScrollTrigger.refresh(); });
    }
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  // Magnetic pull on primary buttons — desktop fine-pointer only, max 4px
  if (finePointer) {
    document.querySelectorAll('.btn, .nav-cta').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - r.left - r.width / 2) / r.width;
        var dy = (e.clientY - r.top - r.height / 2) / r.height;
        gsap.to(btn, { x: dx * 7, y: dy * 5 - 2, duration: 0.5, ease: 'power3.out' });
      });
      btn.addEventListener('mouseleave', function () {
        gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: 'power3.out' });
      });
    });
  }
} else {
  // Reduced motion or no GSAP: reveal via IntersectionObserver / instantly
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
