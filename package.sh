#!/bin/sh
# The zip uploaded to the Chrome Web Store and Edge Add-ons: the extension's files only, no tests or scripts.
set -e
cd "$(dirname "$0")"
node --test import-url.test.mjs
v=$(node -p 'require("./manifest.json").version')
rm -f "arapia-extension-$v.zip"
zip -qr "arapia-extension-$v.zip" manifest.json background.js import-url.js icons _locales
echo "arapia-extension-$v.zip"
