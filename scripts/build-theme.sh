#!/bin/bash
# ============================================================
# build-theme.sh — Build a Single Theme
# Usage: ./scripts/build-theme.sh <theme-name>
# Example: ./scripts/build-theme.sh premium
# ============================================================
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

if [ $# -lt 1 ]; then
  echo "Usage: ./scripts/build-theme.sh <theme-name>"
  echo ""
  echo "Available themes:"
  for d in "$ROOT_DIR/themes"/*/; do
    name=$(basename "$d")
    [ "$name" = "_template" ] && continue
    [ -f "$d/meta.json" ] && echo "  - $name"
  done
  exit 1
fi

THEME_NAME="$1"
THEME_DIR="$ROOT_DIR/themes/$THEME_NAME"

if [ ! -d "$THEME_DIR" ]; then
  echo "Error: Theme '$THEME_NAME' not found at $THEME_DIR"
  exit 1
fi

if [ ! -f "$THEME_DIR/meta.json" ]; then
  echo "Error: Theme '$THEME_NAME' has no meta.json"
  exit 1
fi

echo "→ Building theme: $THEME_NAME"
node "$ROOT_DIR/platform/lib/build.js" "$THEME_NAME"
echo "✓ Done"
