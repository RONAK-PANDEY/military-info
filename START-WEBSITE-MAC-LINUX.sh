#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then echo "Node.js 20.9.0 or newer is required: https://nodejs.org/"; exit 1; fi
if ! node -e 'const [major, minor] = process.versions.node.split(".").map(Number); process.exit(major > 20 || (major === 20 && minor >= 9) ? 0 : 1)'; then
  echo "Node.js 20.9.0 or newer is required: https://nodejs.org/"
  exit 1
fi
if ! command -v npm >/dev/null 2>&1; then echo "npm was not found. Install Node.js with npm."; exit 1; fi
if [ ! -d node_modules ]; then npm install; fi
npm run dev
