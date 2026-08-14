/**
 * progress-bar.js — Scroll Progress Indicator
 *
 * Updates the width of a fixed bar at the top of the page
 * based on how far the user has scrolled.
 *
 * Expects: <div class="progress" aria-hidden="true"></div>
 * at the top of the page (before nav).
 */

(function () {
  'use strict';

  var bar = document.querySelector('.progress');
  if (!bar) return;

  var ticking = false;

  function update() {
    var h = document.documentElement;
    var p = h.scrollTop / (h.scrollHeight - h.clientHeight);
    bar.style.width = (p * 100) + '%';
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        update();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // Set initial state
  update();
})();
