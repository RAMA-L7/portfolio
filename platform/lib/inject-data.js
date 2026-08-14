/**
 * inject-data.js — Template Data Injection Engine
 *
 * Reads an HTML template with {{mustache}}-style placeholders and resolves
 * them against a data object. Supports:
 *   - Simple values:  {{person.name.display}}
 *   - Section loops:  {{#projects}}...{{/projects}}
 *   - Conditionals:   {{#image}}...{{/image}} {{^image}}...{{/image}}
 *   - Nested context: inside a loop, {{.}} is the current item
 *
 * Usage: node inject-data.js <template.html> <data.json>
 */

const fs = require('fs');

/**
 * Resolve a dot-notation path against an object.
 * Special case: path "." returns the object itself (used for {{.}} in loops).
 * Example: resolve(obj, 'person.name.display') → "Rama Krishna Ketha"
 */
function resolve(obj, path) {
  // Special case: {{.}} — return obj['.'] if set, else obj itself
  if (path === '.') {
    return obj != null ? (obj['.'] !== undefined ? obj['.'] : obj) : obj;
  }

  return path.split('.').reduce((acc, key) => {
    if (acc == null) return undefined;
    if (key.includes('[')) {
      const [k, idx] = key.replace(']', '').split('[');
      return Array.isArray(acc[k]) ? acc[k][parseInt(idx, 10)] : undefined;
    }
    return acc[key];
  }, obj);
}

/**
 * Render a template string against data.
 */
function render(template, data) {
  // Section loops: {{#section}}...{{/section}}
  let result = template.replace(/\{\{#(\w[\w.]*)}}([\s\S]*?)\{\{\/\1}}/g, (_, path, content) => {
    const val = resolve(data, path);
    // If val is a truthy non-array value, render content once (boolean conditional)
    if (!Array.isArray(val)) {
      if (val) return render(content, { ...data, '.': val });
      return '';
    }
    return val.map(item => {
      // Build rendering context from the current item
      var ctx = { '.': item };

      // If item is an object, merge it into context with data
      if (typeof item === 'object' && item !== null) {
        // Enrich item with computed fields
        if (item.period) {
          item.period = { ...item.period };
          if (!item.period.startLabel) item.period.startLabel = formatDate(item.period.start);
          if (!item.period.endLabel) item.period.endLabel = item.period.end ? formatDate(item.period.end) : 'Present';
        }
        if (item.category) {
          // Per-company accent colors matching the Premium spec
          var companyColors = {
            'turing': 'cyan',
            'deccan-ai': 'violet',
            'telus': 'teal',
            'dpiind': 'amber',
            'nvidia': 'rose'
          };
          item.categoryColor = companyColors[item.id] || 'cyan';
        }
        if (item.date) item.dateFormatted = formatCertDate(item.date);

        ctx = { ...data, ...item, '.': item };
      }

      return render(content, ctx);
    }).join('');
  });

  // Inverse conditionals: {{^section}}...{{/section}} (renders if falsy/empty)
  result = result.replace(/\{\{\^(\w[\w.]*)}}([\s\S]*?)\{\{\/\1}}/g, (_, path, content) => {
    const val = resolve(data, path);
    if (!val || (Array.isArray(val) && val.length === 0)) {
      return render(content, data);
    }
    return '';
  });

  // Simple values: {{key}} or {{.}}
  result = result.replace(/\{\{([\w.-]+)}}/g, (_, path) => {
    var val = resolve(data, path);
    return val != null ? String(val) : '{{' + path + '}}';
  });

  return result;
}

function formatDate(iso) {
  if (!iso) return '';
  const [y, m] = iso.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[parseInt(m, 10) - 1]} ${y}`;
}

function formatCertDate(iso) {
  if (!iso) return '';
  const [y, m] = iso.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[parseInt(m, 10) - 1]} ${y}`;
}

// CLI
if (require.main === module) {
  const [, , templatePath, dataPath] = process.argv;
  if (!templatePath || !dataPath) {
    console.error('Usage: node inject-data.js <template.html> <data.json>');
    process.exit(1);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
  const output = render(template, data);
  console.log(output);
}

module.exports = { render, resolve };
