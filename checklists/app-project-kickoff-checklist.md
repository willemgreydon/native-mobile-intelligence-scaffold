# App Project Kickoff Checklist

**Objective:** Verify that a new native app project is properly set up and ready for development.

## Project Foundation

- [ ] Project generated from scaffold: `pnpm create:native <slug>`
- [ ] `app.config.ts` updated with real bundle ID and app name (not scaffold defaults)
- [ ] `docs/shared/00-project-overview.md` filled out with project purpose and scope
- [ ] Repository initialized and pushed to remote
- [ ] `.nvmrc` present with Node version

## Identity

- [ ] iOS bundle identifier: `com.{company}.{slug}` — registered in Apple Developer portal
- [ ] Android package: `com.{company}.{slug}` — registered in Google Play Console
- [ ] App name finalized and available on both stores
- [ ] App record created in App Store Connect
- [ ] App record created in Google Play Console

## Development Environment

- [ ] `pnpm doctor` shows Node.js and pnpm ✓
- [ ] `pnpm install` succeeds
- [ ] `pnpm dev` starts Expo dev server
- [ ] App loads in Expo Go on test device (iOS and/or Android)

## Documentation

- [ ] `docs/shared/00-project-overview.md` complete
- [ ] `docs/shared/02-permission-privacy-matrix.md` started with initial permissions
- [ ] Team members know where to find docs and checklists
- [ ] `NATIVE_APP_INTELLIGENCE_MASTER.md` updated with project details

## Quality Setup

- [ ] `pnpm typecheck` passes
- [ ] `pnpm lint` passes
- [ ] `pnpm validate` passes

## Assets (Placeholder or Real)

- [ ] App icon in place (placeholder OK for development)
- [ ] Splash screen in place
- [ ] Plan for real assets before first TestFlight/Play internal test

## Privacy Planning

- [ ] Analytics consent strategy decided (ATT prompt timing, Android consent flow)
- [ ] Permissions list documented in `docs/shared/02-permission-privacy-matrix.md`
- [ ] Privacy policy URL identified (needed for App Store and Play Store)

## Done Criteria

App running in Expo Go with real configuration. Identity registered in both stores. All documentation started.

## Common Failure Modes

- Starting development before bundle identifier is decided
- Not filling out project-overview.md (makes it hard to onboard others)
- Using scaffold placeholder bundle ID in production
