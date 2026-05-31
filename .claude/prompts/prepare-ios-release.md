# Prompt: Prepare iOS Release

Use this prompt to prepare an iOS app for TestFlight or App Store release.

---

## Copy-paste prompt

```
Prepare this iOS app for release. Work through the iOS release checklist.

App details:
- App name: [name]
- Version: [e.g. 1.2.0]
- Build number: [e.g. 42]
- Target: [TestFlight internal / TestFlight external / App Store submission]
- Bundle ID: [e.g. com.company.app]

Please:
1. Open checklists/ios-release-checklist.md and work through every item
2. Verify each item and mark as complete or flag as needing action
3. For any incomplete item, provide the exact steps to complete it
4. Check docs/release/release-runbook-ios.md for the full process
5. Verify PrivacyInfo.xcprivacy exists and is correct
6. Verify all NSUsageDescription strings are present and accurate
7. Confirm the build number is incremented
8. Confirm the version string is correct

After the checklist:
- Report: N items complete, M items need action
- List items needing action with exact steps
- Print the final Xcode archive commands
```

---

## Quick iOS release commands

```bash
# Verify Xcode is set up
xcodebuild -version
pnpm doctor

# Generate native folders (if using Expo)
cd apps/pilot-native
npx expo prebuild

# Open in Xcode
open ios/PilotNative.xcworkspace

# From Xcode:
# Product → Clean Build Folder
# Product → Archive
# Window → Organizer → Distribute App → App Store Connect
```
