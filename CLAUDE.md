# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

# CLAUDE.md — Native Mobile Intelligence Scaffold

Read this completely before taking any action in this repository.
This file is the primary operating instruction for Claude Code and all AI assistants.

---

## 1. Project Identity

**Name:** Native Mobile Intelligence Scaffold
**Type:** Reusable base scaffold — not a production client app
**Owner:** clausrainer (claus.nisslmueller@gmail.com)
**Purpose:** A cloneable, copy-pasteable, generative foundation for every future iOS, Android, Expo, and React Native project.

This repository is the baseline that every future native mobile project inherits from.
It must remain clean, reusable, and correct at all times.

---

## 2. Mission

This scaffold exists to eliminate setup friction on all future native app projects.

When a new native project starts, this scaffold provides:
- Production-ready documentation from day one
- Native app-specific quality gates
- Runnable Expo pilot app as a reference
- Project generator scripts
- Checklists for iOS/Android release, accessibility, UX, privacy, performance, analytics
- AI-agent workflow files (.claude/, .agents/)
- VS Code and tooling configuration

The scaffold must be **maintained in a state where `pnpm create:native my-app` produces a runnable, production-ready starting point in under 60 seconds.**

---

## 3. What This Scaffold Is

- A reusable monorepo base for native mobile projects (iOS, Android, Expo, React Native)
- A documentation intelligence system for the native app lifecycle
- A project generator that stamps out new apps from `templates/expo-app/`
- A pilot reference app (`apps/pilot-native/`) showing the scaffold in action
- A web reference interface (`apps/web/`) for browsing the intelligence system
- An AI-agent operating system (`.claude/`, `.agents/`)
- A quality gate system (checklists, scripts, CI workflows)
- A tooling baseline (TypeScript, ESLint, Prettier, Turbo)

---

## 4. What This Scaffold Is Not

- Not a production client app — do not ship `apps/pilot-native/` directly
- Not a UI kit — `packages/native-ui/` is a placeholder to grow over time
- Not a replacement for Xcode or Android Studio — they remain essential
- Not a backend — no server, database, or API
- Not an opinionated design system — tokens are a baseline, not a final system
- Not a magic CI/CD pipeline — GitHub Actions only validates, does not deploy

---

## 5. Golden Rules

**These rules override everything else:**

1. **Inspect before acting.** Always read the file before editing. Never assume state.
2. **Preserve existing docs.** Never delete `docs/`, `scripts/`, `templates/`, `checklists/`, `README.md`, `NATIVE_APP_INTELLIGENCE_MASTER.md`, `.github/`, `.editorconfig`, `.gitignore`, `.nvmrc`.
3. **Keep the scaffold reusable.** Do not embed client-specific logic anywhere.
4. **Use pnpm.** Never use npm install. Never commit package-lock.json.
5. **TypeScript strict.** No `any`. No unchecked exceptions. No implicit casts.
6. **Real docs only.** No vague placeholder content. Every doc must be actionable.
7. **Scripts must be deterministic.** No random logic. Every script must print clear output.
8. **Never skip quality gates.** `pnpm validate`, `pnpm typecheck`, `pnpm lint` must all pass.
9. **Pilot app is proof-of-concept.** Keep it small, real, and runnable via Expo Go.
10. **When in doubt, ask.** Do not guess at architecture decisions.

---

## 6. Non-Destructive Editing Rules

Before editing any file:

```bash
# Always inspect first
cat <file>                         # Read content
git diff <file>                    # See any uncommitted changes
```

**Never delete these paths:**
- `docs/` and all subdirectories
- `scripts/*.sh` (existing shell scripts)
- `templates/ios/`, `templates/android/`, `templates/flutter/`, `templates/react-native/`
- `NATIVE_APP_INTELLIGENCE_MASTER.md`
- `.github/workflows/mobile-docs-check.yml`
- `.editorconfig`, `.gitignore`, `.nvmrc`

**When adding to existing files:**
- Read the file first
- Append or extend — never replace entire content unless structure is broken
- Keep existing section headings and format

**When removing something:**
- Comment on why it was removed
- Check if anything imports or references it first
- Use `grep -r "thing" . --include="*.ts" --include="*.tsx"` to find references

---

## 7. Required Inspect-First Workflow

**Every session must start with:**

```bash
pwd
ls -la
find . -maxdepth 3 -type f | grep -v node_modules | grep -v .next | grep -v pnpm-lock | sort
```

**Before creating any file, check if it exists:**
```bash
ls -la <path>
cat <path>
```

**Before running any install:**
```bash
cat package.json
cat pnpm-workspace.yaml
```

**Before modifying pilot app:**
```bash
cat apps/pilot-native/package.json
cat apps/pilot-native/app.config.ts  # or app.json
```

---

## 8. Architecture Map

```
native-mobile-intelligence-scaffold/
│
├── CLAUDE.md              ← You are here. Primary AI operating instructions.
├── AGENTS.md              ← Agent role definitions and orchestration.
├── README.md              ← Human-readable project overview.
│
├── apps/
│   ├── pilot-native/      ← Expo Router + React Native reference app (runs first)
│   └── web/               ← Next.js 15 web reference interface
│
├── packages/              ← Shared workspace packages (stubs → grow over time)
│   ├── native-ui/         ← UI primitives
│   ├── native-config/     ← Env config and constants
│   ├── native-telemetry/  ← Analytics and crash reporting utilities
│   ├── native-quality/    ← QA helpers and readiness checkers
│   └── native-docs/       ← Structured documentation metadata
│
├── docs/                  ← Intelligence documentation (lifecycle, ops, standards)
├── blueprints/            ← Platform-specific reference blueprints
├── checklists/            ← Release, quality, privacy, store readiness
├── templates/             ← Scaffolding templates for new apps, screens, features
├── generators/            ← Interactive and script-based generators
├── scripts/               ← Doctor, validate, create, clean
├── tooling/               ← Shared ESLint, TypeScript, Prettier configs
│
├── .claude/               ← Claude Code memory, prompts, commands, workflows
└── .agents/               ← Agent role definitions for multi-agent workflows
```

---

## 9. Folder Responsibilities

| Folder | Purpose | Do |Don't|
|---|---|---|---|
| `apps/pilot-native/` | Reference Expo app | Add screens, demo features | Ship as client app |
| `apps/web/` | Web docs interface | Update for scaffold changes | Add client-specific routes |
| `packages/` | Shared code | Extract reusable primitives | Embed app-specific logic |
| `docs/` | Intelligence docs | Keep current, add new areas | Add client project docs here |
| `blueprints/` | Platform guides | Document best practices | Copy-paste without adapting |
| `checklists/` | Release gates | Keep up to date | Mark complete per-project here |
| `templates/` | Project templates | Keep minimal and correct | Over-engineer |
| `scripts/` | Automation | Keep deterministic | Add interactive UI |
| `.claude/` | AI memory | Document scaffold decisions | Store client secrets |
| `.agents/` | Role system | Define agent scope | Embed business logic |

---

## 10. Native App Stack Strategy

The scaffold supports four native pathways:

| Pathway | When to use | First step |
|---|---|---|
| **Expo (Managed)** | New projects, Expo Go first | `pnpm create:native` → Expo Go |
| **Expo (Bare/Prebuild)** | When native modules needed | `npx expo prebuild` |
| **React Native CLI** | Maximum native control | Clone `templates/expo-app/` and eject |
| **Pure iOS/Android** | Platform-specific only | Use `docs/ios/` or `docs/android/` |

**Default recommendation:** Start with Expo Managed. Use prebuild only when a native module requires it. Document the reason for prebuild in `docs/shared/00-project-overview.md`.

---

## 11. iOS/Xcode Strategy

**Setup chain:**
```
Xcode → Command Line Tools → CocoaPods → expo prebuild → open ios/*.xcworkspace
```

**Key files:**
- `docs/ios/ios-setup.md` — full setup guide
- `docs/ios/signing-and-provisioning.md` — signing guide
- `checklists/ios-release-checklist.md` — pre-release gate
- `blueprints/ios/README.md` — iOS reference blueprint

**Rules:**
- Bundle identifier format: `com.{company}.{appslug}` — all lowercase
- Signing: always use automatic signing in development, manual in release
- Entitlements: only add capabilities that are actually used
- Privacy manifest (`PrivacyInfo.xcprivacy`): required for all App Store submissions since 2024
- Run `pnpm doctor` to verify Xcode setup before starting native iOS work

**When to use Xcode directly:**
- Setting up App Store Connect record
- Managing provisioning profiles and certificates
- Configuring app capabilities
- Profiling with Instruments
- Archiving for release

---

## 12. Android/Android Studio Strategy

**Setup chain:**
```
Android Studio → SDK Manager (API 34+) → AVD Manager → ANDROID_HOME → adb
```

**Key files:**
- `docs/android/android-setup.md` — full setup guide
- `docs/android/signing-keystore.md` — keystore guide
- `checklists/android-release-checklist.md` — pre-release gate
- `blueprints/android/README.md` — Android reference blueprint

**Rules:**
- Application ID format: `com.{company}.{appslug}` — must match Play Console
- targetSdkVersion: always match current Google Play requirement (34+ as of 2024)
- Keystore: NEVER commit to git. Store in `local.properties` (already in `.gitignore`)
- Data safety form: must be completed before Play Store submission
- Test on physical device before internal testing track upload

**When to use Android Studio directly:**
- Managing AVD and emulators
- Profiling with Android Profiler
- Configuring Gradle build variants
- Managing signing configs
- Reviewing build outputs

---

## 13. Expo/React Native Strategy

**The pilot app uses Expo SDK 56 with Expo Router 56 (file-based routing).**

**Key decisions:**
- `expo-router` for navigation (no React Navigation setup needed)
- `react-native-safe-area-context` for safe areas on all screens
- `expo-system-ui` for background color on Android
- Token-driven theming via `src/theme/tokens.ts` — no hardcoded colors
- All screens go in `app/` directory (Expo Router convention)
- Shared logic goes in `src/` directory

**Adding a new screen:**
```bash
pnpm create:screen <name>
# Creates apps/pilot-native/app/<name>.tsx
# Adds route to src/system/routes.ts
# Adds entry to app/index.tsx SECTIONS array
```

**Adding a new feature module:**
```bash
pnpm create:feature <name>
# Creates apps/pilot-native/src/features/<name>/
# Includes data file, types, and optional screen
```

**Expo prebuild** (when native modules needed):
```bash
cd apps/pilot-native
npx expo prebuild
# Generates ios/ and android/ native folders
# After this: use Xcode and Android Studio for native builds
```

**React Native rules:**
- Use `StyleSheet.create()` — never inline style objects (performance)
- Always use `accessibilityLabel` on interactive elements
- Always test on both iOS and Android (visual parity matters)
- Use `Platform.select()` for platform differences, not `if/else`

---

## 14. Accessibility Standards

**Non-negotiable requirements for every screen:**

```tsx
// Every Pressable/TouchableOpacity must have:
accessibilityRole="button"
accessibilityLabel="Descriptive action label"
accessibilityHint="What happens when tapped"  // if not obvious

// Every Text acting as a heading:
accessibilityRole="header"

// Every Image with meaning:
accessibilityLabel="Description of image"
// Decorative images:
accessible={false}
importantForAccessibility="no"  // Android
```

**Size requirements:**
- Touch targets: minimum 44×44pt (iOS) / 48×48dp (Android)
- Font size: minimum 11pt/sp — never smaller
- Must support Dynamic Type (iOS) and font scale (Android)

**Testing:**
- iOS: VoiceOver enabled — navigate by swipe, verify all elements announced
- Android: TalkBack enabled — verify all elements have contentDescription
- Run through `checklists/accessibility-checklist.md` before every release

---

## 15. Performance Standards

**UI thread rules:**
- Never block the main thread for >16ms
- Avoid inline object/array creation in render: `style={{ margin: 8 }}` → `styles.card`
- Use `FlatList`/`SectionList` for all lists — never `Array.map()` in render for >10 items
- Use `getItemLayout` when list items have fixed height
- Provide `keyExtractor` that returns stable string keys

**App start:**
- Cold start: <2s on mid-range device
- Warm start: <500ms
- No blocking operations (storage, crypto, API) before first render

**Images:**
- Always specify `width` and `height` to prevent layout shift
- Use `resizeMode="cover"` or `"contain"` explicitly
- Resize images before display — never display full-resolution unscaled

**Memory:**
- Clean up subscriptions in `useEffect` return
- Cancel pending async operations on unmount
- Avoid retaining large objects in closures

---

## 16. Privacy/Security Standards

**Rules:**
1. No PII in analytics event parameters — always hash or anonymize user IDs
2. No secrets in source code — use `.env` files (in `.gitignore`)
3. No HTTP in production — HTTPS only
4. Auth tokens: Keychain (iOS) / Keystore (Android) only — never AsyncStorage
5. Permissions: request at point of use, not on app launch
6. Analytics: gate behind consent — no tracking before user grants permission (iOS ATT / Android consent)
7. Privacy manifest: `PrivacyInfo.xcprivacy` required for all App Store submissions
8. Data safety: Google Play data safety form must be complete and accurate

**Before adding a new permission:**
- Check if the feature actually requires it
- Add NSUsageDescription to Info.plist (iOS) or manifest (Android)
- Document in `docs/shared/02-permission-privacy-matrix.md`
- Add to privacy checklist

---

## 17. Analytics and Consent Standards

**Event naming convention:** `{domain}_{object}_{action}`
- ✅ `auth_user_login`, `product_item_viewed`, `checkout_order_completed`
- ❌ `loginEvent`, `productView`, `checkoutDone`

**Required baseline events:**
- `app_opened` — every cold start
- `screen_viewed` — every screen navigation with `screen_name` parameter
- `app_backgrounded` — app enters background
- `error_caught` — unhandled errors with `error_type` and `screen` (no PII)

**Consent gate:**
```tsx
// Always check consent before firing analytics
if (analyticsConsent.granted) {
  analytics.track('screen_viewed', { screen_name: 'home' });
}
```

**Reference:** `docs/analytics/event-taxonomy.md`

---

## 18. Release Operations

**iOS release process:**
1. Open `checklists/ios-release-checklist.md`
2. Complete every item in order
3. Follow `docs/release/release-runbook-ios.md`
4. Archive in Xcode → Validate → Upload to App Store Connect
5. TestFlight internal test → External test → Submit for review

**Android release process:**
1. Open `checklists/android-release-checklist.md`
2. Complete every item in order
3. Follow `docs/release/release-runbook-android.md`
4. `./gradlew bundleRelease` → Upload AAB to Play Store internal track
5. Staged rollout: 10% → 25% → 50% → 100%

**Version bumping:**
- iOS: increment `CFBundleShortVersionString` (user-visible) and `CFBundleVersion` (build)
- Android: increment `versionName` (user-visible) and `versionCode` (must always increase)
- Expo: update `version` in `app.config.ts`

**After release:**
- Tag: `git tag v{version}` and push
- Update `CHANGELOG.md`
- Monitor Crashlytics/Sentry for 48h

---

## 19. Documentation Rules

**Every doc must be:**
- Actionable — contains commands, file paths, or checklists
- Current — if something changes in the stack, update the relevant doc
- Specific — "Run `xcodebuild -version`" not "Check Xcode"
- Organized — uses headers, tables, code blocks

**Document locations:**
- `docs/` — intelligence docs (setup, architecture, standards)
- `blueprints/{platform}/README.md` — platform-specific reference guides
- `checklists/` — gate checklists (do not mark complete here; copy to project)
- `.claude/` — AI-agent memory, prompts, commands

**Do not:**
- Write "TODO: fill this in" in docs
- Duplicate content across docs — link instead
- Add client-specific info to scaffold docs
- Create docs without a clear audience and purpose

---

## 20. Code Style Rules

**TypeScript:**
- `strict: true` — always
- No `any` — use `unknown` with type guards
- No `as SomeType` — use type predicates
- Explicit return types on exported functions
- `const` over `let` — use `let` only when reassignment is needed
- Named exports preferred over default exports for reusable code

**React Native:**
- `StyleSheet.create()` for all styles
- Component files: `PascalCase.tsx`
- Screen files: `camelCase.tsx` (Expo Router convention)
- Feature data files: `feature.data.ts`
- Type files: `feature.types.ts`
- No hardcoded color, spacing, or font values — always use `tokens`

**File naming:**
- Components: `ComponentName.tsx`
- Screens (Expo Router): `screenName.tsx`
- Data files: `name.data.ts`
- Type files: `name.types.ts`
- Utility files: `name.utils.ts`
- Test files: `name.test.ts` or `name.spec.ts`

**Import order:**
1. React
2. React Native / Expo
3. Third-party packages
4. Internal packages (`@scaffold/*`)
5. Relative imports (`@/` alias or `../`)

---

## 21. Branch/Commit Expectations

**Branch names:**
- `feat/short-description` — new features
- `fix/short-description` — bug fixes
- `docs/short-description` — documentation only
- `chore/short-description` — tooling, deps
- `release/v{version}` — release branches

**Commit format:**
```
type(scope): short description

feat(pilot): add observability screen
fix(pilot): correct safe area insets on home
docs(ios): update signing guide for Xcode 16
chore: update Expo SDK to 56.x
```

**Types:** feat, fix, docs, chore, refactor, style, test, ci, release
**Scopes:** pilot, web, packages, docs, scripts, checklists, tooling, templates

---

## 22. How to Create a New Project

```bash
# From the scaffold root:
pnpm create:native my-client-app

# Interactive generator:
pnpm scaffold

# This will:
# 1. Copy templates/expo-app/ to my-client-app/
# 2. Replace __APP_NAME__, __APP_SLUG__, __BUNDLE_ID__, __ANDROID_PACKAGE__
# 3. Copy checklists/ to my-client-app/docs/
# 4. Create README.md
# 5. Create .nvmrc
# 6. Print next steps

cd my-client-app
pnpm install
pnpm dev          # Start Expo
pnpm ios          # iOS Simulator
pnpm android      # Android Emulator
```

**After creating:**
1. Update `app.config.ts` with real bundle identifier and company name
2. Fill out `docs/shared/00-project-overview.md`
3. Complete privacy matrix in `docs/shared/02-permission-privacy-matrix.md`
4. Run `pnpm doctor` to verify environment

---

## 23. How to Create a Feature

```bash
pnpm create:feature user-profile
# Creates: apps/pilot-native/src/features/user-profile/
#   user-profile.data.ts
#   user-profile.types.ts
#   user-profile.screen.tsx
```

**Feature module structure:**
```
src/features/feature-name/
├── feature-name.data.ts    ← Static data, API calls, transforms
├── feature-name.types.ts   ← TypeScript types for the feature
├── feature-name.screen.tsx ← Screen component (exported as default)
└── README.md               ← Feature context and usage notes
```

---

## 24. How to Create a Screen

```bash
pnpm create:screen settings
# Creates: apps/pilot-native/app/settings.tsx
# Prints: "Add /settings to app/index.tsx SECTIONS array"
```

Every new screen must:
1. Use `AppShell` as outer wrapper
2. Include `<Stack.Screen options={{ title: 'Screen Title' }} />`
3. Use `tokens` for all styling
4. Include `accessibilityRole="header"` on headings
5. Test on both iOS and Android

---

## 25. How to Run the Pilot

```bash
cd /path/to/native-mobile-intelligence-scaffold
nvm use
pnpm install
pnpm dev:pilot        # Expo dev server → scan QR with Expo Go on device
```

**For specific platforms:**
```bash
pnpm ios              # iOS Simulator (requires Xcode)
pnpm android          # Android Emulator (requires Android Studio)
pnpm web              # Web browser
```

**Generate native folders (when native modules are needed):**
```bash
cd apps/pilot-native
npx expo prebuild
open ios/PilotNative.xcworkspace    # Open in Xcode
# Open android/ in Android Studio
```

---

## 26. How to Run Validation

```bash
pnpm validate         # Checks scaffold structure, files, scripts (exit 0 if OK)
pnpm typecheck        # TypeScript check all workspaces
pnpm lint             # ESLint all workspaces
pnpm format:check     # Prettier check (don't fail CI on this)
```

**All must pass before any PR merge.**

---

## 27. How to Run Doctor

```bash
pnpm doctor           # Checks local toolchain
```

**Doctor checks:**
- Node version (must be >=24)
- pnpm version
- Root package.json present
- Pilot app present
- Xcode/xcodebuild (warns if missing, doesn't fail)
- CocoaPods (warns if missing)
- Java (warns if missing)
- adb/Android SDK (warns if missing)
- Expo CLI (warns if missing)
- Watchman (warns if missing)

Doctor exits 0 even if optional tools are missing.
Doctor exits 1 only if critical scaffold files are broken.

---

## 28. Troubleshooting Principles

**When something breaks:**
1. Read the error message completely
2. Run `pnpm doctor` to check environment
3. Run `pnpm validate` to check scaffold integrity
4. Check `.claude/troubleshooting.md` for known issues
5. Check `.agents/` for the relevant specialist agent
6. Do NOT destructively fix (e.g., `--force`, `--reset-hard`) without understanding why

**Common fix commands:**
```bash
# Metro cache issues
pnpm clean && pnpm install && pnpm dev:pilot

# Dependency conflicts
pnpm install --no-frozen-lockfile

# TypeScript type cache
rm -rf apps/pilot-native/.expo
```

**Never:**
- `rm -rf node_modules && npm install` — use pnpm
- Skip `pnpm validate` after changes
- Commit without running `pnpm typecheck`

---

## 29. Agent Routing Rules

When asking Claude for help, route to the right agent in `.agents/`:

| Task | Use agent |
|---|---|
| Architecture decisions | `.agents/architect.md` |
| iOS/Xcode builds, signing | `.agents/ios-engineer.md` |
| Android/Gradle, Play Store | `.agents/android-engineer.md` |
| Expo, React Native, screens | `.agents/react-native-engineer.md` |
| UI components, design tokens | `.agents/ux-ui-engineer.md` |
| Accessibility audit | `.agents/accessibility-specialist.md` |
| Performance profiling | `.agents/performance-engineer.md` |
| Privacy, permissions, security | `.agents/security-privacy-specialist.md` |
| Release, TestFlight, Play | `.agents/release-manager.md` |
| Tests, quality gates | `.agents/qa-engineer.md` |
| Docs, checklists | `.agents/documentation-engineer.md` |
| Multi-agent coordination | `.agents/prompt-orchestrator.md` |

---

## 30. Output Quality Bar

**Every AI output in this repo must meet:**

- [ ] Works in Expo Go (for pilot app changes)
- [ ] TypeScript strict — no errors on `pnpm typecheck`
- [ ] No ESLint errors on `pnpm lint`
- [ ] `pnpm validate` exits 0
- [ ] Accessible: every interactive element has `accessibilityLabel`
- [ ] Styled with `tokens` — no hardcoded values
- [ ] Real content — no lorem ipsum, no "TODO: implement this"
- [ ] Tests considered — edge cases identified even if not always written
- [ ] Documented — any non-obvious decision has a comment or doc link
- [ ] Reversible — no destructive changes without clear rationale

**The bar is: production-ready scaffold quality, not prototype quality.**

---

## 31. apps/runner — RUNNER Game Architecture

`apps/runner/` is an endless runner game app inside this monorepo. It is a concrete, shippable example of a scaffold-generated native app built for **Very Serious Games**.

**Running the game:**
```bash
pnpm dev:runner           # Metro bundler on port 8081
pnpm ios:runner           # Build + launch on iOS Simulator
```

**Source layout:**
```
apps/runner/
├── app/
│   ├── _layout.tsx       ← StatusBar hidden, SafeAreaProvider, SystemUI bg color
│   └── index.tsx         ← Single route, renders <GameScreen />
├── src/
│   ├── game/
│   │   ├── constants.ts  ← All tunable game values (speed, lanes, hitbox, spawn intervals)
│   │   ├── engine.ts     ← Pure TS game logic — no React, fully testable
│   │   └── types.ts      ← GameState, Obstacle, Lane, GamePhase types
│   ├── hooks/
│   │   ├── useGameLoop.ts      ← rAF loop, countdown timer, highscore I/O
│   │   ├── useSwipeGesture.ts  ← Native touch responder (no gesture library)
│   │   └── useHaptics.ts       ← expo-haptics wrappers per event type
│   ├── components/
│   │   ├── Player.tsx          ← Spring lane transition, hit flash animation
│   │   ├── ObstacleView.tsx    ← Three shape variants: block, spike, wall
│   │   ├── Ground.tsx          ← Scrolling perspective depth lines
│   │   ├── HUD.tsx             ← Score, lives, combo display
│   │   ├── StartScreen.tsx     ← Animated entry, personal best, instructions
│   │   ├── CountdownOverlay.tsx← 3-2-1 countdown, spring-pop per count
│   │   ├── DeathScreen.tsx     ← Screen shake, new-best badge, restart
│   │   └── PauseOverlay.tsx    ← Pause state UI
│   ├── screens/
│   │   └── GameScreen.tsx      ← Wires all components, touch dispatch by phase
│   ├── store/
│   │   └── highscore.ts        ← AsyncStorage get/set, key: "runner:highscore"
│   └── theme/
│       └── tokens.ts           ← Game-specific color palette (dark, purple accent, red obstacle)
├── app.json                    ← bundleIdentifier: com.veryseriousgames.runner
├── metro.config.js             ← Monorepo resolver: nodeModulesPaths + extraNodeModules
└── tsconfig.json               ← Extends expo/tsconfig.base, paths: @/* → ./src/*
```

**Architecture contract:**
- `engine.ts` is pure TypeScript — no React imports, no side effects. All game physics and collision happen here. Pass state in, get next state out.
- `useGameLoop.ts` owns the `requestAnimationFrame` loop and bridges engine output to React state.
- Components are display-only — they receive state props and fire callbacks, no game logic inside.
- All game tuning values live exclusively in `constants.ts` — never hardcode in components.

**Critical monorepo gotchas (iCloud Drive + pnpm):**
- After every `pnpm install`, run: `find node_modules/.pnpm -name "* 2" -delete -o -name "* 2.*" -delete` then `pod install` — iCloud Drive creates " 2" hardlink duplicates that break CocoaPods and Swift compilation.
- `metro.config.js` sets `nodeModulesPaths` and `extraNodeModules` to pin `react` and `react-native` to the runner's own `node_modules` — prevents version mismatch with hoisted packages.
- pnpm overrides live in `pnpm-workspace.yaml` (not `package.json`) — pnpm 11+ moved them there.
- The `ReactNativeRenderer-dev.js` version check was patched to use `.startsWith("19.2.")` instead of exact match — RN 0.85.3 bundles renderer@19.2.3 but Expo 56 peers on react@19.2.6.

**Adding features to the game:**
- New obstacle shapes: add to `ObstacleShape` type in `types.ts`, handle in `engine.ts` spawn logic, add visual variant in `ObstacleView.tsx`
- New game modes: extend `GamePhase` in `types.ts`, handle in `engine.ts` tick, add overlay component
- Sound: add `expo-av` dependency, hook into `shouldHapticDodge`/`shouldHapticHit` flags from `TickResult`
- Leaderboard: extend `highscore.ts` — same AsyncStorage pattern, or swap to a remote service
