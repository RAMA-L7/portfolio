#!/bin/bash
# ============================================================
# dev-server.sh — Local Development Server
#
# Starts a simple HTTP server serving from dist/ and watches
# for file changes to auto-rebuild the current theme.
#
# Requires: Node.js + Python or npx http-server
# ============================================================
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
DIST_DIR="$ROOT_DIR/dist"
PORT="${1:-4000}"
THEME="${2:-premium}"

echo "=============================================="
echo "  Portfolio Platform — Dev Server"
echo "=============================================="
echo "  Theme:   $THEME"
echo "  Port:    $PORT"
echo "  Serving: $DIST_DIR"
echo ""

# Ensure the theme is built
if [ ! -f "$DIST_DIR/v9-$THEME/index.html" ] && [ ! -f "$DIST_DIR/v10-$THEME/index.html" ]; then
  echo "→ Building theme '$THEME' first..."
  bash "$ROOT_DIR/scripts/build-theme.sh" "$THEME"
fi

# Pick a server
if command -v python3 &> /dev/null; then
  echo "→ Starting Python HTTP server..."
  cd "$DIST_DIR" && python3 -m http.server "$PORT"
elif command -v npx &> /dev/null; then
  echo "→ Starting http-server via npx..."
  npx http-server "$DIST_DIR" -p "$PORT" -c-1
else
  echo "Error: Need python3 or npx to start a server."
  echo "Install one of them and try again."
  exit 1
fi
