#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT="$PWD"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
export npm_config_cache="$TMP/npm-cache"
for TARGET in . $(node -e 'const fs=require("node:fs");for(const f of require("./package.json").files)if(fs.existsSync(f+"/package.json"))console.log(f)'); do
  MANIFEST="$ROOT/$TARGET/package.json"
  NAME="$(node -p "require(process.argv[1]).name" "$MANIFEST")"
  DEST="$(mktemp -d "$TMP/pack.XXXXXX")"
  ARCHIVE="$(npm pack "$ROOT/$TARGET" --pack-destination "$DEST" --offline --ignore-scripts --json | node -e 'let s="";process.stdin.on("data",d=>s+=d);process.stdin.on("end",()=>console.log(JSON.parse(s)[0].filename))')"
  INSTALL="$(mktemp -d "$TMP/install.XXXXXX")"
  (cd "$INSTALL" && npm install --ignore-scripts --no-package-lock --no-fund --no-audit --offline "$DEST/$ARCHIVE" >/dev/null)
  test -f "$INSTALL/node_modules/$NAME/package.json"
  if [[ "$TARGET" != "." ]]; then
    for FILE in index.html "$TARGET.js" "$TARGET.css" README.md LICENSE; do test -f "$INSTALL/node_modules/$NAME/$FILE"; done
    test "$(find "$INSTALL/node_modules/$NAME/assets" -name '*.webp' | wc -l)" -ge 1
  else
    for COMP in $(node -e 'const fs=require("node:fs");for(const f of require("./package.json").files)if(fs.existsSync(f+"/package.json"))console.log(f)'); do test -f "$INSTALL/node_modules/$NAME/$COMP/index.html"; done
  fi
  echo "Local archive installation verified: $NAME"
done
