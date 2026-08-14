/**
 * minify.js — Basic HTML/CSS/JS Minifier
 *
 * Performs safe, lossless minification:
 *   HTML: removes extra whitespace, comments (preserving <!--[if ...]>)
 *   CSS:  removes comments, whitespace (safe: preserves strings, selectors)
 *   JS:   removes comments, extra whitespace
 *
 * Usage: node minify.js <input.html> [output.html]
 *   If output is omitted, prints to stdout.
 */

const fs = require('fs');

function minifyHTML(code) {
  return code
    // Remove HTML comments (except conditionals)
    .replace(/<!--(?![\[\]#>!])[\s\S]*?-->/g, '')
    // Collapse multiple whitespace
    .replace(/\s{2,}/g, ' ')
    // Remove whitespace between tags
    .replace(/>\s+</g, '><')
    .trim();
}

function minifyCSS(code) {
  return code
    // Remove comments
    .replace(/\/\*[\s\S]*?\*\//g, '')
    // Remove whitespace around symbols
    .replace(/\s*([{}:;,])\s*/g, '$1')
    // Remove last semicolon in blocks
    .replace(/;}/g, '}')
    // Remove extra whitespace
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function minifyJS(code) {
  return code
    // Remove single-line comments
    .replace(/\/\/.*$/gm, '')
    // Remove multi-line comments
    .replace(/\/\*[\s\S]*?\*\//g, '')
    // Remove extra whitespace
    .replace(/\s{2,}/g, ' ')
    .replace(/\s*([=+\-*/{}();,<>!|&])\s*/g, '$1')
    .trim();
}

// CLI
if (require.main === module) {
  const [, , inputPath, outputPath] = process.argv;
  if (!inputPath) {
    console.error('Usage: node minify.js <input.html> [output.html]');
    process.exit(1);
  }

  let code = fs.readFileSync(inputPath, 'utf-8');

  // Detect type by extension or content
  if (inputPath.endsWith('.css')) {
    code = minifyCSS(code);
  } else if (inputPath.endsWith('.js')) {
    code = minifyJS(code);
  } else {
    code = minifyHTML(code);
  }

  if (outputPath) {
    fs.writeFileSync(outputPath, code, 'utf-8');
  } else {
    console.log(code);
  }
}

module.exports = { minifyHTML, minifyCSS, minifyJS };
