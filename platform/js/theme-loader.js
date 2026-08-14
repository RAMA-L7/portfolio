/**
 * theme-loader.js — Theme Token Injector
 *
 * Reads theme tokens from an inline <script id="theme-tokens"> JSON block
 * and injects every token as a CSS custom property on :root.
 *
 * Usage: Include <script id="theme-tokens" type="application/json">...</script>
 * in the HTML <head> BEFORE this script loads.
 */

(function () {
  'use strict';

  const tokensScript = document.getElementById('theme-tokens');
  if (!tokensScript) {
    console.warn('[theme-loader] No <script id="theme-tokens"> found. Skipping token injection.');
    return;
  }

  let tokens;
  try {
    tokens = JSON.parse(tokensScript.textContent);
  } catch (e) {
    console.error('[theme-loader] Failed to parse theme tokens JSON:', e);
    return;
  }

  const root = document.documentElement;
  const seen = new Set();

  /** Recursively flatten nested objects into CSS custom properties.
   *  Skips the first nesting level so { colors: { bg-deep: "#000" } }
   *  injects --bg-deep, not --colors-bg-deep. */
  function inject(obj, prefix = '', skipFirstLevel = true) {
    for (const [key, value] of Object.entries(obj)) {
      if (['description', 'version', 'extends', '$schema'].includes(key)) continue;

      const prop = prefix
        ? `${prefix}-${key.replace(/_/g, '-')}`
        : `--${key.replace(/_/g, '-')}`;

      if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
        if (skipFirstLevel) {
          inject(value, '', false);
        } else {
          inject(value, prop.replace(/^--/, ''), false);
        }
      } else if (typeof value === 'string' || typeof value === 'number') {
        if (!seen.has(prop)) {
          root.style.setProperty(prop, String(value));
          seen.add(prop);
        }
      }
    }
  }

  inject(tokens);
  console.debug('[theme-loader] Injected', seen.size, 'CSS custom properties.');
})();
