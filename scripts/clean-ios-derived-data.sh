#!/usr/bin/env bash
set -euo pipefail

echo "Removing Xcode DerivedData..."
rm -rf "$HOME/Library/Developer/Xcode/DerivedData"
echo "Done."
