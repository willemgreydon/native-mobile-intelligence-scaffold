#!/usr/bin/env bash
set -euo pipefail

if [ ! -f "./gradlew" ]; then
  echo "No Gradle wrapper found. Run this from Android project root."
  exit 1
fi

./gradlew clean bundleRelease
