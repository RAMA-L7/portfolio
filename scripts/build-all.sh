#!/bin/bash
# ============================================================
# build-all.sh — Build Every Theme
# Reads themes/ directory and builds each theme via build.js.
# Output: dist/v<version>-<name>/index.html for each theme.
# ============================================================
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
THEMES_DIR="$ROOT_DIR/themes"
DIST_DIR="$ROOT_DIR/dist"

echo "=============================================="
echo "  Portfolio Platform — Build All Themes"
echo "=============================================="

# Ensure dist directory exists
mkdir -p "$DIST_DIR"

# Count themes
theme_count=0
for theme_dir in "$THEMES_DIR"/*/; do
  theme_name=$(basename "$theme_dir")
  # Skip _template
  [ "$theme_name" = "_template" ] && continue
  # Must have meta.json to be buildable
  [ ! -f "$theme_dir/meta.json" ] && continue
  theme_count=$((theme_count + 1))
done

if [ "$theme_count" -eq 0 ]; then
  echo "⚠ No themes found in $THEMES_DIR"
  echo "  Create a theme: ./scripts/new-theme.sh my-theme \"My Theme\" 1"
  exit 0
fi

echo "→ Found $theme_count theme(s) to build"
echo ""

# Build each theme
for theme_dir in "$THEMES_DIR"/*/; do
  theme_name=$(basename "$theme_dir")
  [ "$theme_name" = "_template" ] && continue
  [ ! -f "$theme_dir/meta.json" ] && continue

  echo "  Building: $theme_name..."

  node "$ROOT_DIR/platform/lib/build.js" "$theme_name"

  if [ $? -eq 0 ]; then
    echo "  ✓ $theme_name built successfully"
  else
    echo "  ✗ $theme_name build failed"
  fi
  echo ""
done

# Generate sitemap
if command -v node &> /dev/null; then
  node "$ROOT_DIR/platform/lib/generate-sitemap.js" "$DIST_DIR" "https://rama-l7.github.io"
fi

echo "=============================================="
echo "  Build complete! Output in: $DIST_DIR"
echo "=============================================="
