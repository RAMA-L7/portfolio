/**
 * router.js — Section Navigation & Active Link Tracking
 *
 * 1. Smooth scrolls to sections when nav links are clicked.
 * 2. Highlights the current section's nav link using IntersectionObserver.
 * 3. Updates aria-current on the active link.
 *
 * Expects: nav links with href="#section-id"
 *          sections with matching id="section-id"
 */

(function () {
  'use strict';

  var nav = document.getElementById('primary-nav');
  if (!nav) return;

  // Build a map of section IDs → nav anchors
  var anchors = {};
  nav.querySelectorAll('a[href^="#"]').forEach(function (a) {
    var id = a.getAttribute('href').slice(1);
    if (id) anchors[id] = a;
  });

  var sectionIds = Object.keys(anchors);
  if (!sectionIds.length) return;

  // Smooth scroll on click
  nav.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var target = document.getElementById(a.getAttribute('href').slice(1));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });

  // IntersectionObserver for active nav tracking
  if ('IntersectionObserver' in window) {
    var sections = sectionIds
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var a = anchors[entry.target.id];
        if (!a) return;
        if (entry.isIntersecting) {
          // Remove current from all
          Object.values(anchors).forEach(function (link) {
            link.removeAttribute('aria-current');
          });
          a.setAttribute('aria-current', 'true');
        }
      });
    }, {
      rootMargin: '-45% 0px -50% 0px'
    });

    sections.forEach(function (s) { navIo.observe(s); });
  }
})();
