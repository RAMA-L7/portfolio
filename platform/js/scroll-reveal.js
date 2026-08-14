/**
 * scroll-reveal.js — IntersectionObserver Scroll Reveal Engine
 *
 * Watches elements with the `.reveal` class and adds `.in` when
 * they enter the viewport. Single-fire — unobserve after reveal.
 *
 * Also respects prefers-reduced-motion: if enabled, reveals immediately.
 */

(function () {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const els = document.querySelectorAll('.reveal');

  if (!els.length) return;

  if (reduce || !('IntersectionObserver' in window)) {
    // Reveal everything instantly
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -8% 0px'
  });

  els.forEach(function (el) { io.observe(el); });
})();
