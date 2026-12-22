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
    document.body.classList.toggle('menu-open', open);
  });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      menu.classList.remove('open');
      document.body.classList.remove('menu-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      menu.classList.remove('open');
      document.body.classList.remove('menu-open');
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
    .from('.hero-arch', { clipPath: 'inset(100% 0 0 0 round 28px)', duration: 1.35, ease: 'power4.inOut' }, 0.25)
    .from('.hero-arch img', { scale: 1.12, duration: 1.8, ease: 'power3.out' }, 0.25)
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
      gsap.fromTo(img, { yPercent: -2.5, scale: 1.03 }, {
        yPercent: 2.5, scale: 1.03, ease: 'none',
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

// ===== v7 polish: navbar, scroll theme, text animation, info motion =====
(function () {
  var nav = document.querySelector('.nav');

  // Scroll progress bar + back-to-top
  var progress = document.createElement('div');
  progress.className = 'scroll-progress'; progress.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progress);
  var toTop = document.createElement('button');
  toTop.className = 'to-top'; toTop.type = 'button';
  toTop.setAttribute('aria-label', 'Back to top'); toTop.innerHTML = '&uarr;';
  document.body.appendChild(toTop);
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  });

  var ticking = false;
  function onScroll() {
    var y = window.scrollY || 0;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
    if (nav) nav.classList.toggle('scrolled', y > 24);
    toTop.classList.toggle('show', y > 700);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  if (reduced || !window.gsap) return;
  var gsap = window.gsap;
  var ST = window.ScrollTrigger;

  // Word-by-word heading animation (preserves accent spans and <br>)
  function splitWords(el) {
    var words = [];
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var span = document.createElement('span');
            span.className = 'w'; span.textContent = part;
            frag.appendChild(span); words.push(span);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1 && child.tagName !== 'BR') walk(child);
      });
    })(el);
    return words;
  }
  document.querySelectorAll('.sec-head h2, .page-head h1, .cta-band h2').forEach(function (h) {
    var words = splitWords(h);
    if (!words.length || !ST) return;
    gsap.from(words, {
      yPercent: 60, autoAlpha: 0, rotateX: -35, transformOrigin: '50% 100%',
      duration: 0.95, ease: 'power3.out', stagger: 0.055,
      scrollTrigger: { trigger: h, start: 'top 86%', once: true }
    });
  });

  // Hero spec numbers count up
  document.querySelectorAll('.hero-meta b').forEach(function (b) {
    var match = b.textContent.match(/(\d+)/);
    if (!match) return;
    var target = parseInt(match[1], 10), prefix = b.textContent.slice(0, match.index),
        suffix = b.textContent.slice(match.index + match[1].length), obj = { v: 0 };
    gsap.to(obj, {
      v: target, duration: 1.4, delay: 0.9, ease: 'power2.out',
      onUpdate: function () { b.textContent = prefix + Math.round(obj.v) + suffix; },
      onComplete: function () { b.closest('span').classList.add('in'); }
    });
  });

  // Hero chips + gentle mouse parallax (desktop only)
  gsap.from('.hero-chip', { y: 18, autoAlpha: 0, scale: 0.9, duration: 0.9, ease: 'back.out(1.6)', stagger: 0.14, delay: 1.15 });
  if (finePointer && document.querySelector('.hero-fig')) {
    var fig = document.querySelector('.hero-fig');
    fig.addEventListener('mousemove', function (e) {
      var r = fig.getBoundingClientRect();
      var dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;
      gsap.to('.hero-arch', { rotateY: dx * 4, rotateX: -dy * 4, duration: 0.7, ease: 'power3.out' });
      gsap.to('.hero-chip.chip-a', { x: dx * -12, y: dy * -8, duration: 0.7, ease: 'power3.out' });
      gsap.to('.hero-chip.chip-b', { x: dx * 10, y: dy * 8, duration: 0.7, ease: 'power3.out' });
    });
    fig.addEventListener('mouseleave', function () {
      gsap.to('.hero-arch, .hero-chip', { rotateX: 0, rotateY: 0, x: 0, y: 0, duration: 0.9, ease: 'power3.out' });
    });
  }

  if (ST) {
    // Steps light up as they pass through the viewport
    document.querySelectorAll('.step').forEach(function (step) {
      ST.create({
        trigger: step, start: 'top 72%', end: 'bottom 38%',
        onToggle: function (self) { step.classList.toggle('active', self.isActive); }
      });
    });
    // Info cards / checklist rise with a slight stagger per group
    document.querySelectorAll('.info-grid, .check-list, .fact-strip').forEach(function (group) {
      gsap.from(group.children, {
        y: 34, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08,
        scrollTrigger: { trigger: group, start: 'top 88%', once: true }
      });
    });
    // Dark + CTA bands settle in with scale
    document.querySelectorAll('.dark, .cta-band').forEach(function (band) {
      gsap.from(band, {
        scale: 0.985, autoAlpha: 0.4, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: band, start: 'top 92%', once: true }
      });
    });
  }

  // Smooth FAQ open/close
  document.querySelectorAll('.faq details').forEach(function (d) {
    var summary = d.querySelector('summary'), body = d.querySelector('.faq-a');
    if (!summary || !body) return;
    summary.addEventListener('click', function (e) {
      e.preventDefault();
      if (d.open) {
        gsap.to(body, { height: 0, autoAlpha: 0, duration: 0.4, ease: 'power2.inOut',
          onComplete: function () { d.open = false; gsap.set(body, { clearProps: 'height,opacity,visibility' }); } });
      } else {
        d.open = true;
        gsap.from(body, { height: 0, autoAlpha: 0, duration: 0.55, ease: 'power3.out',
          onComplete: function () { gsap.set(body, { clearProps: 'height,opacity,visibility' }); } });
      }
    });
  });
})();
