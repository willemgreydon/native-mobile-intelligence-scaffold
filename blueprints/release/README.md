# Blueprint: Release

Release operations reference.

## iOS Release
See: checklists/ios-release-checklist.md
See: docs/release/release-runbook-ios.md
See: .claude/commands/release-ios.md

## Android Release
See: checklists/android-release-checklist.md
See: docs/release/release-runbook-android.md
See: .claude/commands/release-android.md

## Version strategy
- iOS: CFBundleShortVersionString (1.2.3) + CFBundleVersion (42)
- Android: versionName (1.2.3) + versionCode (42, always incrementing)
- Expo: version in app.config.ts

## Post-release
- Tag: git tag v1.x.x && git push origin v1.x.x
- Monitor: Crashlytics/Sentry 48h
- Staged rollout: Android 10% → 25% → 50% → 100%
