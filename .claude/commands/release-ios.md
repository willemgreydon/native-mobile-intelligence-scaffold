# Command: Release iOS

## Purpose
Archive and submit an iOS app to TestFlight or App Store.

## When to run
When preparing an iOS release.

## Pre-flight
```bash
pnpm doctor                     # Verify Xcode present
# Complete checklists/ios-release-checklist.md first
```

## Commands
```bash
# 1. Generate native folder (Expo projects)
cd apps/pilot-native
npx expo prebuild

# 2. Open Xcode
open ios/PilotNative.xcworkspace

# 3. In Xcode:
#    - Select Generic iOS Device as build target
#    - Product → Clean Build Folder
#    - Product → Archive
#    - Window → Organizer
#    - Select archive → Distribute App
#    - App Store Connect → Upload

# 4. Tag the release
git tag v1.x.x
git push origin v1.x.x
```

## Expected output
Xcode Organizer shows: "App Successfully Uploaded to App Store Connect"

## Failure interpretation
- Signing error → check certificates and provisioning profiles in Xcode
- Bitcode error → set "Enable Bitcode" to No in build settings
- Missing NSUsageDescription → add to Info.plist (or app.config.ts)
- PrivacyInfo.xcprivacy error → create the file per Apple's requirements

## Next step
Check App Store Connect → TestFlight for the build to appear (takes 5-15 min).
