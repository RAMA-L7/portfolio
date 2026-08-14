#!/bin/bash
# ============================================================
# new-theme.sh — Scaffold a New Theme
# Usage: ./scripts/new-theme.sh <name> "<Display Name>" <version>
# Example: ./scripts/new-theme.sh cyberpunk "Cyberpunk" 11
# ============================================================
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
TEMPLATE_DIR="$ROOT_DIR/themes/_template"

if [ $# -lt 1 ]; then
  echo "Usage: ./scripts/new-theme.sh <name> [\"Display Name\"] [version]"
  echo ""
  echo "Examples:"
  echo "  ./scripts/new-theme.sh cyberpunk \"Cyberpunk\" 11"
  echo "  ./scripts/new-theme.sh minimal \"Minimal\" 12"
  echo "  ./scripts/new-theme.sh experimental"
  exit 1
fi

THEME_NAME="$1"
DISPLAY_NAME="${2:-$THEME_NAME}"
VERSION="${3:-0}"
THEME_DIR="$ROOT_DIR/themes/$THEME_NAME"

if [ -d "$THEME_DIR" ]; then
  echo "Error: Theme '$THEME_NAME' already exists at $THEME_DIR"
  exit 1
fi

echo "→ Creating new theme: $DISPLAY_NAME (v$VERSION)"

# Copy template
cp -r "$TEMPLATE_DIR" "$THEME_DIR"

# Update meta.json
META_FILE="$THEME_DIR/meta.json"
node -e "
const m = require('fs').readFileSync('$META_FILE', 'utf-8');
const d = JSON.parse(m);
d.version = '$VERSION';
d.name = '$THEME_NAME';
d.displayName = '$DISPLAY_NAME';
require('fs').writeFileSync('$META_FILE', JSON.stringify(d, null, 2) + '\n', 'utf-8');
"

echo "✓ Theme created at: $THEME_DIR"
echo ""
echo "Next steps:"
echo "  1. Edit $THEME_DIR/theme.json — choose colors and fonts"
echo "  2. Edit $THEME_DIR/style.css — add your styles"
echo "  3. Build: ./scripts/build-theme.sh $THEME_NAME"
echo "  4. Open: dist/v${VERSION}-${THEME_NAME}/index.html"
