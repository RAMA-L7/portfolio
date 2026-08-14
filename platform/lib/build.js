/**
 * build.js — Build Orchestrator
 *
 * The main build script. Given a theme name, it:
 *   1. Reads platform/data.json
 *   2. Reads platform/tokens/core.json
 *   3. Reads themes/<theme>/theme.json
 *   4. Merges tokens (core + theme overrides)
 *   5. Reads all platform/components/*.html
 *   6. Injects data into component templates
 *   7. Concatenates CSS (reset + base + animations + section files + theme/style.css)
 *   8. Assembles the final index.html
 *
 * Usage: node platform/lib/build.js <theme-name>
 *   Output: dist/v<version>-<theme>/index.html
 */

const fs = require('fs');
const path = require('path');

const injectData = require('./inject-data');
const injectTheme = require('./inject-theme');

// Paths
const ROOT = path.resolve(__dirname, '..', '..');
const PLATFORM = path.join(ROOT, 'platform');
const THEMES = path.join(ROOT, 'themes');
const DIST = path.join(ROOT, 'dist');

function log(msg) { console.log(`[build] ${msg}`); }

function read(file) { return fs.readFileSync(file, 'utf-8'); }

function readJSON(file) { return JSON.parse(read(file)); }

function main() {
  const themeName = process.argv[2];
  if (!themeName) {
    console.error('Usage: node platform/lib/build.js <theme-name>');
    console.error('Available themes: ' + getAvailableThemes().join(', '));
    process.exit(1);
  }

  const themeDir = path.join(THEMES, themeName);
  if (!fs.existsSync(themeDir)) {
    console.error(`Theme "${themeName}" not found at ${themeDir}`);
    process.exit(1);
  }

  // 1. Read data
  log('Reading data...');
  const data = readJSON(path.join(PLATFORM, 'data.json'));

  // 2. Read theme meta + tokens
  log(`Loading theme: ${themeName}...`);
  const meta = readJSON(path.join(themeDir, 'meta.json'));
  const themeConfig = readJSON(path.join(themeDir, 'theme.json'));
  const coreTokens = readJSON(path.join(PLATFORM, 'tokens', 'core.json'));

  // 3. Merge tokens
  const mergedTokens = injectTheme.deepMerge(coreTokens, themeConfig.tokens || {});
  const fontsParam = injectTheme.buildFontsParam(themeConfig.fonts || []);

  // 4. Build CSS
  log('Assembling CSS...');
  let css = '';
  const cssFiles = ['reset.css', 'base.css', 'animations.css', 'utilities.css'];
  for (const file of cssFiles) {
    const fpath = path.join(PLATFORM, 'css', file);
    if (fs.existsSync(fpath)) css += read(fpath) + '\n';
  }
  // Section CSS
  const sectionDir = path.join(PLATFORM, 'sections');
  if (fs.existsSync(sectionDir)) {
    fs.readdirSync(sectionDir).filter(f => f.endsWith('.css')).sort().forEach(f => {
      css += read(path.join(sectionDir, f)) + '\n';
    });
  }
  // Theme-specific CSS
  const themeCssPath = path.join(themeDir, 'style.css');
  if (fs.existsSync(themeCssPath)) css += read(themeCssPath) + '\n';

  // 5. Add custom properties from tokens
  const tokenCSS = injectTheme.flattenToCSS(mergedTokens, '');
  // Check that tokens actually produced CSS vars
  if (!tokenCSS) {
    log('WARNING: tokenCSS is empty — check flattenToCSS and mergedTokens');
  }
  css = `:root {\n${tokenCSS}}\n\n` + css;

  // 6. Build fonts param string
  data.fontsParam = fontsParam;

  // 7. Inject tokens JSON for runtime theme-loader
  data.tokensJson = JSON.stringify(mergedTokens);
  data.tokens = mergedTokens;

  // 8. Read and render components
  log('Rendering components...');
  const componentsDir = path.join(PLATFORM, 'components');
  const componentFiles = [
    'head.html', 'loader.html', 'nav.html',
    'hero.html', 'about.html', 'experience.html',
    'skills.html', 'projects.html', 'education.html',
    'certifications.html', 'contact.html', 'footer.html'
  ];

  // Components placed OUTSIDE <main> (loader, nav)
  let body = '';
  for (const file of ['loader.html', 'nav.html']) {
    const fpath = path.join(componentsDir, file);
    if (fs.existsSync(fpath)) {
      const raw = read(fpath);
      body += injectData.render(raw, data) + '\n';
    }
  }

  // Components placed INSIDE <main id="main">
  body += '<main id="main">\n';
  for (const file of ['hero.html', 'about.html', 'experience.html', 'skills.html', 'projects.html', 'education.html', 'certifications.html', 'contact.html']) {
    const fpath = path.join(componentsDir, file);
    if (fs.existsSync(fpath)) {
      const raw = read(fpath);
      body += injectData.render(raw, data) + '\n';
    }
  }
  body += '</main>\n';

  // Components placed OUTSIDE <main> (footer)
  for (const file of ['footer.html']) {
    const fpath = path.join(componentsDir, file);
    if (fs.existsSync(fpath)) {
      const raw = read(fpath);
      body += injectData.render(raw, data) + '\n';
    }
  }

  // 9. Build body scripts
  log('Assembling scripts...');
  let scripts = '';
  const jsFiles = ['utils.js', 'theme-loader.js', 'scroll-reveal.js', 'mobile-nav.js', 'progress-bar.js', 'router.js', 'main.js'];
  for (const file of jsFiles) {
    const fpath = path.join(PLATFORM, 'js', file);
    if (fs.existsSync(fpath)) scripts += read(fpath) + '\n';
  }
  // Theme-specific JS
  const themeJsPath = path.join(themeDir, 'script.js');
  if (fs.existsSync(themeJsPath)) scripts += read(themeJsPath) + '\n';

  // 10. Build head
  const headRaw = read(path.join(componentsDir, 'head.html'));
  data.css = css;
  const head = injectData.render(headRaw, data);

  // 11. Final HTML
  log('Assembling final output...');
  const html = `${head}
<body>
  ${body}
  <script>${scripts}</script>
</body>
</html>`;

  // 12. Write output
  const version = meta.version || '0';
  const outputDir = path.join(DIST, `v${version}-${themeName}`);
  if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });
  const outputPath = path.join(outputDir, 'index.html');
  fs.writeFileSync(outputPath, html, 'utf-8');

  log(`✓ Built ${outputPath} (${(html.length / 1024).toFixed(0)} KB)`);
}

function getAvailableThemes() {
  if (!fs.existsSync(THEMES)) return [];
  return fs.readdirSync(THEMES).filter(f => {
    return fs.statSync(path.join(THEMES, f)).isDirectory() && f !== '_template';
  });
}

main();
