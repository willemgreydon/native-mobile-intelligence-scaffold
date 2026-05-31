# Android Release Runbook

## Before Build

- Pull latest main
- Verify versionCode incremented
- Verify versionName
- Run unit tests
- Run UI tests if available
- Test emulator
- Test physical device
- Check permissions
- Check Data Safety alignment
- Check adaptive icon
- Check splash screen
- Verify no debug endpoints

## Build

```bash
./gradlew clean bundleRelease
```

## Internal Testing

- Upload AAB to internal testing
- Add release notes
- Install from Play testing track
- Smoke test installed release

## Production

- Complete Data Safety
- Complete content rating
- Complete app access
- Use staged rollout
- Monitor Android Vitals
- Monitor crashes and ANRs
