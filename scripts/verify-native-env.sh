#!/usr/bin/env bash
set -euo pipefail

echo "Native Mobile Environment Check"
echo "================================"

echo "\nmacOS:"
sw_vers 2>/dev/null || echo "Not macOS or sw_vers unavailable"

echo "\nXcode:"
xcodebuild -version 2>/dev/null || echo "Xcode not available"

echo "\nXcode path:"
xcode-select -p 2>/dev/null || echo "xcode-select not configured"

echo "\niOS runtimes:"
xcrun simctl list runtimes 2>/dev/null | head -30 || echo "simctl not available"

echo "\nJava:"
java -version 2>&1 || echo "Java not available"

echo "\nGradle wrapper:"
if [ -f "./gradlew" ]; then ./gradlew --version | head -20; else echo "No Gradle wrapper in current directory"; fi

echo "\nAndroid SDK:"
echo "ANDROID_HOME=${ANDROID_HOME:-not set}"
echo "ANDROID_SDK_ROOT=${ANDROID_SDK_ROOT:-not set}"

echo "\nNode:"
node -v 2>/dev/null || echo "Node not available"

echo "\npnpm:"
pnpm -v 2>/dev/null || echo "pnpm not available"

echo "\nFlutter:"
flutter --version 2>/dev/null | head -5 || echo "Flutter not available"

echo "\nDone."
