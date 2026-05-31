# Android Release Checklist

Use before every Google Play submission.

## Identity & Signing
- [ ] applicationId matches Google Play package name
- [ ] versionCode incremented
- [ ] versionName updated
- [ ] Release keystore referenced in build.gradle
- [ ] keystore password in local.properties (NOT committed)

## Permissions
- [ ] All permissions in AndroidManifest.xml justified
- [ ] No unused permissions declared
- [ ] POST_NOTIFICATIONS permission requested at runtime (Android 13+)

## Build
- [ ] AAB built with `./gradlew bundleRelease`
- [ ] AAB signed with release keystore
- [ ] R8/ProGuard rules verified (no broken obfuscation)
- [ ] Minimum SDK and target SDK current

## Testing
- [ ] Release AAB smoke tested on physical device
- [ ] Core flows tested end-to-end
- [ ] Accessibility (TalkBack) tested on primary screens
- [ ] Device compatibility tested: small phone and tablet

## Store Assets
- [ ] App name, short description, full description final
- [ ] Screenshots for phone and 7-inch tablet
- [ ] Feature graphic present
- [ ] Content rating completed
- [ ] Data safety section complete and accurate

## Google Play Console
- [ ] AAB uploaded to internal testing track
- [ ] Internal testers confirmed core flows
- [ ] Release notes written (What's new)
- [ ] Rollout plan: staged 10% → 25% → 50% → 100%

## Observability
- [ ] Crash monitoring active in release build
- [ ] Firebase / Crashlytics enabled for release variant
- [ ] Android vitals baseline reviewed

## Final Sign-off
- [ ] CHANGELOG.md updated
- [ ] Git tag created: `git tag v{version}`
- [ ] Branch merged to main
