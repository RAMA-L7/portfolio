# Theme Template

## Files to Edit

| File | Purpose |
|---|---|
| `theme.json` | Colors, fonts, layout choices, animation presets |
| `style.css` | Component-level CSS overrides |
| `meta.json` | Version number, display name |
| `script.js` (optional) | Theme-specific JavaScript |

## Quick Start

1. Copy this folder: `cp -r themes/_template themes/my-theme`
2. Edit `themes/my-theme/theme.json` — pick your palette and fonts
3. Edit `themes/my-theme/style.css` — style your components
4. Edit `themes/my-theme/meta.json` — set name and version
5. Build: `./scripts/build-theme.sh my-theme`
6. Open: `dist/v0-my-theme/index.html`

Or use the scaffold script: `./scripts/new-theme.sh my-theme "My Theme" 14`
