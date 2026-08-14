/**
 * mobile-nav.js — Mobile Navigation Toggle
 *
 * Handles hamburger menu open/close, aria-expanded sync,
 * focus management, and Escape key to close.
 *
 * Expects: <button class="nav-toggle" aria-controls="primary-nav">
 *          <nav id="primary-nav">
 */

(function () {
  'use strict';

  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');
  if (!btn || !nav) return;

  /** Toggle menu open/closed */
  function toggle(force) {
    var open = document.body.classList.toggle('nav-open', force);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');

    if (open) {
      // Focus first link in the nav
      var firstLink = nav.querySelector('a, button');
      if (firstLink) firstLink.focus();
    } else {
      btn.focus();
    }
  }

  // Click toggle button
  btn.addEventListener('click', function () { toggle(); });

  // Close when a nav link is clicked
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a, button')) toggle(false);
  });

  // Close on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
      toggle(false);
    }
  });

  // Close on outside click
  document.addEventListener('click', function (e) {
    if (document.body.classList.contains('nav-open')) {
      if (!e.target.closest('nav, .nav-toggle')) toggle(false);
    }
  });
})();
