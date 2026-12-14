#!/usr/bin/env bash
set -uo pipefail
rm -rf /tmp/du/apps && mkdir -p /tmp/du/apps
while read -r slug c; do
  [ -z "${slug:-}" ] && continue
  d=/tmp/du/apps/$slug; mkdir -p "$d"
  if docker cp "$c":/app/dist "$d/dist" 2>/dev/null; then echo "dist  $slug"; else echo "NODIST $slug"; rm -rf "$d/dist"; fi
  if docker cp "$c":/app/api "$d/api" 2>/dev/null; then echo "api   $slug"; else echo "noapi  $slug"; rm -rf "$d/api"; fi
done
du -sh /tmp/du/apps
