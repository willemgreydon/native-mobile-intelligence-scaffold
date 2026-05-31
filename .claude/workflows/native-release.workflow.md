# Workflow: Native Release

## Trigger
Releasing a new version to App Store and/or Google Play.

## Inputs
- Version number (semver: 1.2.3)
- Build number / version code (must increment)
- Release notes
- Target: TestFlight internal / App Store / Play internal / Play production

## Steps

### 1. Complete release checklists
```bash
# iOS:
open checklists/ios-release-checklist.md    # Work through every item

# Android:
open checklists/android-release-checklist.md
```

### 2. Bump version
```typescript
// app.config.ts:
version: "1.2.3",
ios: { buildNumber: "42" },
android: { versionCode: 42 }
```

### 3. Run quality gates
```bash
pnpm typecheck
pnpm lint
pnpm validate
```

### 4. Generate native folders
```bash
cd apps/pilot-native
npx expo prebuild
```

### 5. iOS build
```bash
open ios/PilotNative.xcworkspace
# Product → Archive → Distribute → App Store Connect
```

### 6. Android build
```bash
cd android
./gradlew bundleRelease
# Upload app-release.aab to Play Console
```

### 7. TestFlight / Internal test
- Minimum 2 testers confirm core flows
- Any critical issues → fix, increment build, re-upload

### 8. Submit / Promote
- iOS: Submit for App Store Review with release notes
- Android: Promote internal → production staged rollout (10%)

### 9. Post-release
```bash
git tag v1.2.3 && git push origin v1.2.3
# Update CHANGELOG.md
# Monitor Crashlytics/Sentry for 48h
```

## Quality Gates
- [ ] All checklist items complete
- [ ] `pnpm typecheck` passes
- [ ] `pnpm lint` passes
- [ ] Internal testers approved
- [ ] Crashlytics active in release build
- [ ] Release notes written

## Definition of Done
App live on TestFlight (iOS) or internal track (Android). Monitoring active.

## Rollback Path
iOS: Remove build from TestFlight, do not promote to App Store.
Android: Halt rollout in Play Console, use previous version as target.
