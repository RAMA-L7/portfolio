/**
 * main.js — Platform Entry Point
 *
 * Orchestrates all shared JS modules. Loaded last (deferred).
 * This file exists to provide a single import/load point.
 * Each module above is self-initializing (IIFE), so this
 * file mostly serves as documentation and a load order guard.
 *
 * Load order (in HTML):
 *   1. utils.js
 *   2. theme-loader.js
 *   3. scroll-reveal.js
 *   4. mobile-nav.js
 *   5. progress-bar.js
 *   6. router.js
 *   7. (theme-specific script.js)
 *   8. main.js
 */

(function () {
  'use strict';

  // Mark HTML element to indicate JS is active
  document.documentElement.classList.add('js');

  console.debug('[platform] All shared modules loaded.');
})();
