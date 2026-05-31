# Workflow: App Store Submission

## Trigger
Preparing an iOS app for App Store review.

## Inputs
- App Record in App Store Connect (must exist)
- Bundle identifier registered
- All checklists complete

## Steps

### 1. Pre-submission gate
```bash
# Complete every item:
open checklists/ios-release-checklist.md
open checklists/app-store-readiness.md
open checklists/privacy-security-checklist.md
```

### 2. Archive in Xcode
```
Product → Clean Build Folder
Product → Archive
```

### 3. Upload via Xcode Organizer
```
Window → Organizer → Select Archive → Distribute App
→ App Store Connect → Upload
```

### 4. App Store Connect checklist
- [ ] App name, subtitle, description final
- [ ] Screenshots for all required sizes uploaded
- [ ] Privacy policy URL valid
- [ ] ATT usage description (if using IDFA)
- [ ] Age rating completed
- [ ] Pricing set

### 5. Submit for review
- Select build in "What to Test"
- Write release notes
- Submit for Review

## Quality Gates
All items in `checklists/app-store-readiness.md` complete.

## Definition of Done
App status: "Waiting for Review" in App Store Connect.

## Rollback Path
Remove build from review queue in App Store Connect → Prepare for Submission.
