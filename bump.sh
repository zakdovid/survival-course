#!/bin/sh
# Bump the app version so phones pick up a new release: ./bump.sh learn-v12
set -e
v="$1"; [ -n "$v" ] || { echo "usage: ./bump.sh learn-vN"; exit 1; }
sed -i "s/const CACHE = \"[^\"]*\"/const CACHE = \"$v\"/" sw.js
sed -i "s/const APP_V = \"[^\"]*\"/const APP_V = \"$v\"/" app.js
printf '{"v":"%s"}\n' "$v" > version.json
