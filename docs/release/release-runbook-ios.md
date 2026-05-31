# iOS Release Runbook

## Before Archive

- Pull latest main
- Verify app version
- Verify build number
- Run unit tests
- Run UI tests if available
- Test on simulator
- Test on physical device
- Verify privacy strings
- Verify app icon
- Verify launch screen
- Verify deep links
- Verify push notifications if used
- Verify no debug endpoints

## Archive

- Select release scheme
- Select Any iOS Device
- Product → Archive
- Validate archive
- Upload to App Store Connect

## TestFlight

- Add build notes
- Add internal testers
- Install TestFlight build
- Smoke test real installed build

## App Review

- Complete metadata
- Complete privacy details
- Add review notes
- Add demo credentials if needed
- Submit for review

## After Approval

- Use manual or scheduled release
- Prefer phased rollout for risky releases
- Monitor crashes
- Monitor reviews
- Monitor analytics
