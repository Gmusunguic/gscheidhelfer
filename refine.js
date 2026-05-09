/* ═══════════════════════════════════════════════════════════════════
   GSCHEIDHELFER — ELITE REFINEMENT JS
   Runs alongside main.js. Adds subtle premium micro-interactions.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* 1. IntersectionObserver reveal — smoother, further threshold */
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });

    document.querySelectorAll('.rf-fade, [data-rf], .reveal').forEach(function (el) {
      if (!el.classList.contains('in')) io.observe(el);
    });
  } else {
    document.querySelectorAll('.rf-fade, [data-rf], .reveal').forEach(function (el) {
      el.classList.add('in');
    });
  }

  /* 2. Tactile button press (subtle scale) */
  var pressTargets = '.btn, .nav__cta, .mnav-cta, .bk-submit, .pkg__cta, .filter-btn, .faq__q';
  document.addEventListener('pointerdown', function (e) {
    var el = e.target.closest(pressTargets);
    if (!el) return;
    el.style.transition = 'transform .1s ease';
    el.style.transform = (el.style.transform || '').replace(/\s*scale\([^)]*\)/g, '') + ' scale(.985)';
  }, { passive: true });
  function releasePress(e) {
    var el = e.target.closest(pressTargets);
    if (!el) return;
    el.style.transition = '';
    el.style.transform = (el.style.transform || '').replace(/\s*scale\([^)]*\)/g, '');
  }
  document.addEventListener('pointerup', releasePress, { passive: true });
  document.addEventListener('pointercancel', releasePress, { passive: true });
  document.addEventListener('pointerleave', releasePress, { passive: true });

  /* 3. Smooth anchor scroll with correct offset */
  if (!reduce) {
    document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (!id || id.length < 2) return;
        var target;
        try { target = document.querySelector(id); } catch (err) { return; }
        if (!target) return;
        e.preventDefault();
        var top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });
  }

  /* 4. Header solid state at 8px scroll */
  var hdr = document.getElementById('hdr');
  if (hdr) {
    var setScrolled = function () {
      if (window.scrollY > 8) hdr.classList.add('scrolled');
      else hdr.classList.remove('scrolled');
    };
    setScrolled();
    window.addEventListener('scroll', setScrolled, { passive: true });
  }

  /* 5. Hero stats stagger — one-shot when first visible */
  if ('IntersectionObserver' in window && !reduce) {
    var stats = document.querySelectorAll('.hero__stat');
    if (stats.length) {
      stats.forEach(function (s, i) {
        s.style.opacity = '0';
        s.style.transform = 'translateY(10px)';
        s.style.transition = 'opacity .7s cubic-bezier(.22,1,.36,1) ' + (i * 0.09) + 's, transform .7s cubic-bezier(.22,1,.36,1) ' + (i * 0.09) + 's';
      });
      var statsIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            stats.forEach(function (s) {
              s.style.opacity = '1';
              s.style.transform = 'none';
            });
            statsIO.disconnect();
          }
        });
      }, { threshold: 0.4 });
      statsIO.observe(stats[0].parentNode);
    }
  }

  /* 6. Mark loaded */
  document.documentElement.classList.add('rf-ready');

  /* ═══════════════════════════════════════════════════════════════
     ELITE POLISH — $50k tier micro-interactions
     Only run on desktop with fine pointer + no reduced-motion.
     ═══════════════════════════════════════════════════════════════ */

  var elite = fine && !reduce;

  /* 7. Magnetic buttons on desktop — subtle pull toward cursor */
  if (elite) {
    var magneticTargets = document.querySelectorAll('.btn--primary, .btn--navy, .nav__cta, .btn--how-cta, .pkg__cta--primary, .bk-submit');
    magneticTargets.forEach(function (btn) {
      var strength = 12; // max px shift
      btn.addEventListener('mousemove', function (e) {
        var rect = btn.getBoundingClientRect();
        var x = e.clientX - rect.left - rect.width / 2;
        var y = e.clientY - rect.top - rect.height / 2;
        var distance = Math.sqrt(x * x + y * y);
        var max = Math.max(rect.width, rect.height) / 2;
        var pull = Math.min(distance / max, 1);
        var tx = (x / max) * strength * pull;
        var ty = (y / max) * strength * pull;
        btn.style.transform = 'translate(' + tx.toFixed(2) + 'px, ' + (ty - 2).toFixed(2) + 'px)';
      });
      btn.addEventListener('mouseleave', function () {
        btn.style.transform = '';
      });
    });
  }

  /* 8. Subtle hero image parallax on scroll (desktop only) */
  if (elite) {
    var heroImg = document.querySelector('.hero__media img');
    if (heroImg) {
      var heroMedia = heroImg.closest('.hero__media');
      var lastY = 0;
      var ticking = false;
      var updateParallax = function () {
        if (!heroMedia) return;
        var rect = heroMedia.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) {
          ticking = false;
          return;
        }
        var progress = Math.max(0, Math.min(1, -rect.top / window.innerHeight));
        var shift = progress * 18; // max 18px translate
        heroImg.style.setProperty('--parallax-y', shift.toFixed(1) + 'px');
        heroImg.style.transform = 'translateY(' + shift.toFixed(1) + 'px) scale(1.04)';
        ticking = false;
      };
      window.addEventListener('scroll', function () {
        if (!ticking) {
          window.requestAnimationFrame(updateParallax);
          ticking = true;
        }
      }, { passive: true });
      updateParallax();
    }
  }

  /* 9. Staggered reveal for grid siblings — choreographed entrance */
  if ('IntersectionObserver' in window && !reduce) {
    var groups = [
      '.hiw-grid',
      '.svc-grid',
      '.pricing-v2__grid',
      '.hero__trust',
      '.coverage__locations',
      '.hr-pillars',
      '.trust-strip__items',
      '.why-us__stats',
      '.tprem-grid'
    ];
    groups.forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (grid) {
        var children = Array.from(grid.children);
        if (!children.length) return;
        var gridIO = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              children.forEach(function (child, i) {
                child.style.opacity = '0';
                child.style.transform = 'translateY(14px)';
                child.style.transition = 'opacity .7s cubic-bezier(.16,1,.3,1) ' + (i * 0.08) + 's, transform .7s cubic-bezier(.16,1,.3,1) ' + (i * 0.08) + 's';
                requestAnimationFrame(function () {
                  child.style.opacity = '1';
                  child.style.transform = 'none';
                });
              });
              gridIO.disconnect();
            }
          });
        }, { threshold: 0.15 });
        gridIO.observe(grid);
      });
    });
  }

  /* 10. Card tilt on hover — desktop only, very subtle */
  if (elite) {
    var tiltTargets = document.querySelectorAll('.tprem-card, .hiw-step, .pkg, .coverage__map-card');
    tiltTargets.forEach(function (card) {
      if (card.closest('.tprem-card--featured')) return; // skip the dark featured testimonial
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;
        var maxTilt = 2.5;
        card.style.transform = 'translateY(-6px) rotateX(' + (-y * maxTilt).toFixed(2) + 'deg) rotateY(' + (x * maxTilt).toFixed(2) + 'deg)';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }
})();
