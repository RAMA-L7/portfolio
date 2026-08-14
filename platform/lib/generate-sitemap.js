/**
 * generate-sitemap.js — SEO Sitemap Generator
 *
 * Reads the dist/ directory structure and generates sitemap.xml.
 *
 * Usage: node generate-sitemap.js <dist-dir> <base-url> [output-path]
 *   Default output: <dist-dir>/sitemap.xml
 */

const fs = require('fs');
const path = require('path');

function generateSitemap(distDir, baseUrl, outputPath) {
  if (!outputPath) outputPath = path.join(distDir, 'sitemap.xml');

  const today = new Date().toISOString().split('T')[0];

  // Walk dist/ for index.html files
  const entries = [];
  function walk(dir, relativePath) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const full = path.join(dir, file);
      const stat = fs.statSync(full);
      if (stat.isDirectory()) {
        walk(full, path.join(relativePath, file));
      } else if (file === 'index.html') {
        const urlPath = relativePath === '' ? '' : '/' + relativePath.replace(/\\/g, '/');
        entries.push({ url: baseUrl + urlPath + '/', modified: today });
      }
    }
  }

  walk(distDir, '');

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  for (const entry of entries) {
    xml += `  <url><loc>${entry.url}</loc><lastmod>${entry.modified}</lastmod></url>\n`;
  }
  xml += '</urlset>\n';

  fs.writeFileSync(outputPath, xml, 'utf-8');
  const count = entries.length;
  console.log(`[sitemap] Generated sitemap with ${count} URL${count !== 1 ? 's' : ''} → ${outputPath}`);
  return xml;
}

// CLI
if (require.main === module) {
  const [, , distDir, baseUrl, outputPath] = process.argv;
  if (!distDir || !baseUrl) {
    console.error('Usage: node generate-sitemap.js <dist-dir> <base-url> [output-path]');
    process.exit(1);
  }
  generateSitemap(distDir, baseUrl, outputPath);
}

module.exports = { generateSitemap };
