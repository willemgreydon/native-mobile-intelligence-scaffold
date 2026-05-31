# Command: Release Android

## Purpose
Build a signed AAB and submit to Google Play.

## When to run
When preparing an Android release.

## Pre-flight
```bash
pnpm doctor                     # Verify Java and adb present
# Complete checklists/android-release-checklist.md first
# Verify local.properties has keystore config
```

## Commands
```bash
# 1. Generate native folder (Expo projects)
cd apps/pilot-native
npx expo prebuild

# 2. Build release AAB
cd android
./gradlew bundleRelease

# Output: android/app/build/outputs/bundle/release/app-release.aab

# 3. Upload to Google Play Console
#    Internal testing → Upload AAB → Submit

# 4. Tag the release
git tag v1.x.x
git push origin v1.x.x
```

## Expected output
```
BUILD SUCCESSFUL in 45s
```

## Failure interpretation
- Signing error → check `local.properties` has correct keystore paths
- `ANDROID_HOME not set` → export ANDROID_HOME in shell profile
- versionCode must increase → increment in build.gradle
- Missing permission description → add to AndroidManifest.xml

## Next step
Log into Google Play Console → Internal testing → verify AAB uploaded.
