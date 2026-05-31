# Crash Reporting Checklist

**Objective:** Verify that crash reporting is configured, active, and producing actionable reports.

## SDK Integration

- [ ] Crashlytics or Sentry SDK added to project dependencies
- [ ] SDK initialized in app entry point (_layout.tsx or App.tsx)
- [ ] SDK key/DSN not hardcoded in source — loaded from environment variable
- [ ] SDK active in release build (not only in debug)

**Evidence required:** Console log showing SDK initialized on app start

## iOS-specific

- [ ] dSYM (debug symbols) uploaded to crash reporting platform
- [ ] Schema/scheme set to upload dSYM automatically after archive build
- [ ] Crashlytics appears in Firebase console for iOS app

## Android-specific

- [ ] ProGuard mapping file uploaded to crash reporting platform
- [ ] Mapping upload configured in Gradle (`firebaseCrashlytics` plugin)
- [ ] Crashlytics appears in Firebase console for Android app

## Verification

- [ ] Test crash triggered and appeared in dashboard within 5 minutes
- [ ] Crash includes correct version and build number
- [ ] Stack trace is symbolicated (not obfuscated)
- [ ] Crash reporting does not include PII in user context

## Alerts

- [ ] Crash-free sessions alert set (threshold: <99.5%)
- [ ] Alert notification configured (email or Slack)
- [ ] On-call rotation knows to check crash dashboard after release

## Done Criteria

Test crash visible in platform dashboard with symbolicated stack trace. Alert configured. dSYM/mapping uploaded.

## Common Failure Modes

- SDK only active with debug build flag
- dSYM not uploaded (Xcode setting disabled)
- ProGuard mapping not uploaded (Gradle plugin not configured)
- SDK initialized but test crash not triggered to verify
