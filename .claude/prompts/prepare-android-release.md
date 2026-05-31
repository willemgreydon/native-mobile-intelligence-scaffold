# Prompt: Prepare Android Release

Use this prompt to prepare an Android app for Play Store release.

---

## Copy-paste prompt

```
Prepare this Android app for Play Store release. Work through the Android release checklist.

App details:
- App name: [name]
- Version: [e.g. 1.2.0]
- Version code: [e.g. 42]
- Target: [Internal testing / Closed testing / Production]
- Package: [e.g. com.company.app]

Please:
1. Open checklists/android-release-checklist.md and work through every item
2. Verify each item and mark as complete or flag as needing action
3. Check docs/release/release-runbook-android.md for the full process
4. Verify signing config is configured (keystore in local.properties)
5. Verify targetSdkVersion meets Play Store requirements (34+)
6. Verify versionCode is incremented (must always increase)
7. Verify data safety form requirements in checklists/google-play-readiness.md

After the checklist:
- Report: N items complete, M items need action
- List items needing action with exact steps
- Print the final Gradle build commands
```

---

## Quick Android release commands

```bash
# Verify Android setup
pnpm doctor
adb devices              # Should show connected device or emulator

# Generate native folders (if using Expo)
cd apps/pilot-native
npx expo prebuild

# Build release AAB
cd android
./gradlew bundleRelease

# Output location:
# android/app/build/outputs/bundle/release/app-release.aab
```
