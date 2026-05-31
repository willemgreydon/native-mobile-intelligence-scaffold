# Blueprint: Android

Android development reference for this scaffold.

## Setup
See: docs/android/android-setup.md

## Signing
See: docs/android/signing-keystore.md

## Release
See: checklists/android-release-checklist.md
See: docs/release/release-runbook-android.md

## Key decisions
- applicationId: com.{company}.{appslug}
- targetSdkVersion: 34+ (current Play Store requirement)
- Always use AAB (not APK) for Play Store

## Templates
- templates/android/AndroidManifest.permission-snippets.xml
- templates/android/build.gradle.kts.release-snippet
