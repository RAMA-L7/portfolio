#!/bin/bash
# ============================================================
# update-data.sh — Regenerate All Themes from Data
#
# Use this after editing platform/data.json to rebuild
# every theme with the updated content.
# ============================================================
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

echo "=============================================="
echo "  Data Update — Rebuilding All Themes"
echo "=============================================="
echo ""
echo "→ Source: platform/data.json"
echo ""

# Validate JSON
if ! node -e "JSON.parse(require('fs').readFileSync('$ROOT_DIR/platform/data.json', 'utf-8'))" 2>/dev/null; then
  echo "✗ Error: platform/data.json contains invalid JSON"
  exit 1
fi

echo "✓ JSON valid"
echo ""

# Rebuild all themes
bash "$ROOT_DIR/scripts/build-all.sh"

echo ""
echo "✓ All themes rebuilt from updated data."
