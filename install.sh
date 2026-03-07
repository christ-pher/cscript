#!/usr/bin/env bash
set -euo pipefail

REPO="christ-pher/cscript"
ASSET_NAME="cscript"
INSTALL_DIR="$HOME/bin"

mkdir -p "$INSTALL_DIR"

URL="$(curl -fsSL "https://api.github.com/repos/$REPO/releases/latest" \
  | grep "browser_download_url" \
  | grep "$ASSET_NAME\"" \
  | cut -d '"' -f 4)"

curl -fL "$URL" -o "$INSTALL_DIR/$ASSET_NAME"
chmod +x "$INSTALL_DIR/$ASSET_NAME"

echo "Installed $ASSET_NAME to $INSTALL_DIR/$ASSET_NAME"
