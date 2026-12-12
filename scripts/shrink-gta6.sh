#!/usr/bin/env bash
set -euo pipefail

# Finds gta6.* in ~/Downloads and trims + compresses a crisp web-ready clip
# into media/gta6.mp4 (~40 MB, ready for GitHub Pages / custom domains).
#
# Usage:
#   ./scripts/shrink-gta6.sh
#   ./scripts/shrink-gta6.sh 00:01:00 150 [/optional/path/to/gta6.mp4]

START="${1:-00:00:15}"
DURATION="${2:-150}"
INPUT="${3:-}"

if ! command -v ffmpeg >/dev/null 2>&1; then
  echo "ffmpeg not found. Install it first:"
  echo "  macOS : brew install ffmpeg"
  echo "  Ubuntu: sudo apt-get install -y ffmpeg"
  exit 1
fi

if [[ -z "$INPUT" ]]; then
  INPUT="$(find "$HOME/Downloads" -maxdepth 1 -type f -iname 'gta6.*' 2>/dev/null | head -n 1 || true)"
fi

if [[ -z "$INPUT" || ! -f "$INPUT" ]]; then
  echo "Could not find gta6.* in $HOME/Downloads."
  echo "Pass the path explicitly: ./scripts/shrink-gta6.sh 00:00:15 150 /path/to/gta6.mp4"
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
OUT_DIR="$REPO_ROOT/media"
mkdir -p "$OUT_DIR"
OUT_FILE="$OUT_DIR/gta6.mp4"

echo "Source : $INPUT"
echo "Clip   : starting at $START for ${DURATION}s -> $OUT_FILE"

ffmpeg -y -ss "$START" -i "$INPUT" -t "$DURATION" \
  -vf "scale='min(1920,iw)':-2" \
  -c:v libx264 -preset fast -b:v 2100k -maxrate 2800k -bufsize 4200k -pix_fmt yuv420p \
  -c:a aac -b:a 128k \
  -movflags +faststart \
  "$OUT_FILE"

SIZE_MB="$(du -m "$OUT_FILE" | cut -f1)"
echo ""
echo "Done! Created $OUT_FILE (${SIZE_MB} MB)."
if (( SIZE_MB > 95 )); then
  echo "Heads up: over GitHub's 100 MB limit — re-run with a shorter duration (e.g. 120s)."
else
  echo "Ready to commit and push to GitHub Pages!"
fi
