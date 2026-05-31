# iOS Release Checklist

Use before every App Store submission.

## Identity & Signing
- [ ] Bundle identifier matches App Store Connect app
- [ ] Version and build number incremented
- [ ] Team ID correct in Xcode target signing
- [ ] Provisioning profile valid and not expired
- [ ] Release certificate valid and not expired

## Privacy & Permissions
- [ ] PrivacyInfo.xcprivacy present and complete
- [ ] All NSUsageDescription strings present and accurate
- [ ] No unused permissions declared
- [ ] ATT prompt implemented (if using IDFA/analytics)

## Build
- [ ] Archive built with Release scheme (not Debug)
- [ ] No warnings in Xcode for release target
- [ ] Archive validated in Xcode Organizer (no errors)
- [ ] dSYM uploaded to crash monitoring platform

## Testing
- [ ] Release build smoke tested on physical device
- [ ] Core flows tested end-to-end
- [ ] Accessibility (VoiceOver) tested on primary screens
- [ ] Edge cases: no network, low battery, background/foreground

## Store Assets
- [ ] App name, subtitle, description final
- [ ] Screenshots for all required device sizes
- [ ] App preview (optional but recommended)
- [ ] Keywords optimized
- [ ] Support URL valid

## TestFlight
- [ ] Build uploaded to App Store Connect
- [ ] Internal testers confirmed core flows
- [ ] What's new / release notes written
- [ ] External test group (if applicable) approved

## Observability
- [ ] Crash monitoring active in release build
- [ ] Analytics events verified in release mode
- [ ] Error tracking / Sentry DSN set for release

## Final Sign-off
- [ ] CHANGELOG.md updated
- [ ] Git tag created: `git tag v{version}`
- [ ] Branch merged to main
