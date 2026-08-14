/**
 * inject-theme.js — Theme Token Resolver
 *
 * Merges core tokens with theme-specific overrides and generates
 * the CSS custom property block + Google Fonts param string.
 *
 * Usage: node inject-theme.js <theme.json> <core.json>
 */

const fs = require('fs');
const path = require('path');

/**
 * Deep-merge two objects. Theme values override core values.
 */
function deepMerge(base, override) {
  const result = { ...base };
  for (const key of Object.keys(override)) {
    if (override[key] !== null && typeof override[key] === 'object' && !Array.isArray(override[key])) {
      result[key] = deepMerge(result[key] || {}, override[key]);
    } else {
      result[key] = override[key];
    }
  }
  return result;
}

/**
 * Flatten nested tokens into CSS custom property assignments.
 * Skips the first level of nesting so { colors: { bg-deep: "#000" } }
 * produces "  --bg-deep: #000;" not "  --colors-bg-deep: #000;".
 */
function flattenToCSS(obj, prefix = '', skipFirstLevel = true) {
  let css = '';
  for (const [key, value] of Object.entries(obj)) {
    // Skip meta keys that aren't CSS tokens
    if (['description', 'version', 'extends', '$schema'].includes(key)) continue;

    const prop = prefix ? `${prefix}-${key.replace(/_/g, '-')}` : key.replace(/_/g, '-');

    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      // At the root level, skip the category prefix entirely so
      // only the child keys become CSS variable names
      if (skipFirstLevel) {
        css += flattenToCSS(value, '', false);
      } else {
        css += flattenToCSS(value, prop, false);
      }
    } else if (typeof value === 'string') {
      css += `  --${prop}: ${value};\n`;
    }
  }
  return css;
}

/**
 * Build a Google Fonts URL param string from a theme's font list.
 */
function buildFontsParam(fonts) {
  if (!fonts || !Array.isArray(fonts)) return '';
  return fonts.join('&family=');
}

// CLI
if (require.main === module) {
  const [, , themePath, corePath] = process.argv;
  if (!themePath || !corePath) {
    console.error('Usage: node inject-theme.js <theme.json> <core.json>');
    process.exit(1);
  }

  const core = JSON.parse(fs.readFileSync(corePath, 'utf-8'));
  const theme = JSON.parse(fs.readFileSync(themePath, 'utf-8'));

  const mergedTokens = deepMerge(core, theme.tokens || {});
  const cssVars = flattenToCSS({}, mergedTokens);

  // Inject fonts as a CSS custom property for use in base.css
  if (theme.fonts) {
    const fontStack = theme.fonts.join(', ');
    // We don't inject font stack since it's in the Google Fonts URL
  }

  const result = {
    cssVars,
    fontsParam: buildFontsParam(theme.fonts || []),
    mergedTokens
  };

  console.log(JSON.stringify(result, null, 2));
}

module.exports = { deepMerge, flattenToCSS, buildFontsParam };
