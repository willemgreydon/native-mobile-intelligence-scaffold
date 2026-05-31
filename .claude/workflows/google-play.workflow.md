# Workflow: Google Play Submission

## Trigger
Preparing an Android app for Google Play.

## Inputs
- App record in Google Play Console (must exist)
- Package name registered
- All checklists complete

## Steps

### 1. Pre-submission gate
```bash
open checklists/android-release-checklist.md
open checklists/google-play-readiness.md
open checklists/privacy-security-checklist.md
```

### 2. Build release AAB
```bash
cd android
./gradlew bundleRelease
# Output: app/build/outputs/bundle/release/app-release.aab
```

### 3. Upload to internal testing
Play Console → Testing → Internal testing → Create new release → Upload AAB

### 4. Internal test
- Invite minimum 2 internal testers
- Confirm core flows work
- Confirm no crashes in Play Console crash dashboard

### 5. Promote to production
Play Console → Production → Create release → Promote from internal
Start staged rollout: 10%

### 6. Monitor rollout
- Check Android Vitals: ANR rate, crash rate
- If issues: halt rollout immediately
- Expand: 10% → 25% → 50% → 100% over 1-2 weeks

## Quality Gates
All items in `checklists/google-play-readiness.md` complete.

## Definition of Done
App live at 100% rollout. Crash-free sessions >99.5%.

## Rollback Path
Play Console → Production → halt rollout and update rollout % to 0.
