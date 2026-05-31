# Project Glossary

Key terms and concepts used in this scaffold.

---

## Scaffold
The entire `native-mobile-intelligence-scaffold` repository. Contains templates, docs, scripts, and the pilot app. Is NOT a production app.

## Pilot App
`apps/pilot-native/` — an Expo React Native app that demonstrates the scaffold's design system and navigation patterns. Not for shipping to App Store/Play Store directly.

## Monorepo
This repository uses a pnpm workspace monorepo. `apps/`, `packages/`, and `tooling/` are separate workspace packages managed from the root.

## Expo Managed Workflow
Using Expo without generating native `ios/` or `android/` folders. Runs via Expo Go or Expo CLI. Simplest setup.

## Expo Bare Workflow / Prebuild
Running `expo prebuild` to generate native `ios/` and `android/` folders. Required when using native modules not in the Expo SDK.

## Expo Go
Free app from App Store/Play Store. Scans a QR code to run an Expo app without installing it natively. Used for rapid development.

## tokens
Design system values in `src/theme/tokens.ts`. Includes colors, spacing, border radius, font sizes, font weights. All styling must reference these.

## App Shell
`src/components/AppShell.tsx` — a SafeAreaView + ScrollView wrapper used by every screen. Handles background color and safe area insets.

## Blueprint
Files in `blueprints/{platform}/README.md` — platform-specific reference guides for iOS, Android, Expo, release, store, etc.

## Bundle Identifier (iOS)
Reverse-domain string identifying the iOS app: `com.company.appslug`. Must match App Store Connect record exactly.

## Application ID / Package Name (Android)
Reverse-domain string identifying the Android app: `com.company.appslug`. Must match Google Play Console record exactly.

## Turbo
Build system tool. Runs `lint`, `typecheck`, `build` tasks across all workspaces with caching.

## Quality Gate
A check that must pass before a merge, release, or scaffold operation. See `.claude/quality-gates.md`.

## Checklist
A pre-release or pre-operation document in `checklists/`. Must be completed (not just read) before the relevant operation.

## allowBuilds (pnpm 11)
In pnpm 11, native package build scripts must be explicitly allowed in `pnpm-workspace.yaml` under `allowBuilds`.

## ReadinessItem
A data structure used in the pilot app to represent an iOS or Android readiness checklist item. Defined in `src/features/readiness/readiness.data.ts`.

## StatusPill
UI component showing `complete`, `pending`, `open`, or `required` status with color coding.

## PrivacyInfo.xcprivacy
iOS privacy manifest file required for all App Store submissions since 2024. Declares which privacy-relevant APIs the app uses and why.

## versionCode (Android)
An integer that must be incremented for every Play Store upload. Different from `versionName` (the human-readable version string).
