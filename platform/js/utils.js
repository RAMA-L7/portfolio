/**
 * utils.js — Shared utility functions
 * Debounce, throttle, and other helpers used across modules.
 */

/** Debounce: delays fn until `delay` ms after last invocation */
export function debounce(fn, delay = 100) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/** Throttle: calls fn at most once every `interval` ms */
export function throttle(fn, interval = 50) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= interval) {
      last = now;
      fn(...args);
    }
  };
}

/** Check if reduced motion is preferred */
export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
