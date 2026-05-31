# CLAUDE.md — Native Mobile Intelligence Scaffold

Primary operating instructions for Claude Code and all AI agents.
Read completely before taking any action in this repository.

---

## 1. Identity & Mission

**Name:** Native Mobile Intelligence Scaffold
**Owner:** clausrainer (claus.nisslmueller@gmail.com)
**Type:** Reusable monorepo base — not a production client app

**Purpose:** Eliminate setup friction on every future native app project. When a new project starts, this scaffold delivers production-ready docs, quality gates, a runnable Expo pilot, generators, checklists, and AI-agent workflow files from day one.

**Constraint:** Always maintained so `pnpm create:native my-app` produces a runnable, production-ready starting point in under 60 seconds.

**Current stack:** Node 24 · pnpm 11.4.0 · Expo SDK 56 · Expo Router 56 · React Native 0.85 · TypeScript strict · Turbo · Next.js 15 (web)

---

## 2. Golden Rules

These override everything else.

1. **Inspect before acting.** Read the file before editing. Never assume state.
2. **Preserve protected paths.** Never delete `docs/`, `scripts/`, `templates/`, `checklists/`, `README.md`, `NATIVE_APP_INTELLIGENCE_MASTER.md`, `.github/`, `.editorconfig`, `.gitignore`, `.nvmrc`.
3. **Keep it reusable.** No client-specific logic anywhere in the scaffold.
4. **Use pnpm only.** Never `npm install`. Never commit `package-lock.json`.
5. **TypeScript strict.** No `any`. No `as SomeType`. No unchecked exceptions.
6. **Real docs only.** No placeholder content. Every doc must be actionable.
7. **Scripts are deterministic.** No random logic. Every script prints clear output.
8. **Quality gates always pass.** `pnpm validate`, `pnpm typecheck`, `pnpm lint` must all be green before any merge.
9. **Pilot is proof-of-concept.** Keep it small, real, and runnable in Expo Go.
10. **When in doubt, ask.** Do not guess at architecture decisions.

---

## 3. Before You Act

**Every session starts with:**
```bash
pwd && ls -la
find . -maxdepth 3 -type f | grep -v node_modules | grep -v .next | grep -v pnpm-lock | sort
```

**Before creating any file:**
```bash
ls -la <path>   # Does it already exist?
```

**Before editing any file:**
```bash
# Read it first — never edit blind
```

**Before running installs:**
```bash
cat package.json
cat pnpm-workspace.yaml
```

**When removing something:**
```bash
grep -r "thing" . --include="*.ts" --include="*.tsx"   # Find all references first
```

**Protected paths — never delete:**
- `docs/` and all subdirectories
- `scripts/*.sh`
- `templates/ios/`, `templates/android/`, `templates/flutter/`, `templates/react-native/`
- `NATIVE_APP_INTELLIGENCE_MASTER.md`
- `.github/workflows/mobile-docs-check.yml`
- `.editorconfig`, `.gitignore`, `.nvmrc`

---

## 4. Architecture Map

```
native-mobile-intelligence-scaffold/
├── CLAUDE.md              ← You are here. Primary AI operating instructions.
├── AGENTS.md              ← Agent role definitions and orchestration.
├── README.md              ← Human-readable project overview.
│
├── apps/
│   ├── pilot-native/      ← Expo Router + React Native reference app
│   ├── runner/            ← Endless runner game (Very Serious Games example)
│   └── web/               ← Next.js 15 web reference interface
│
├── packages/
│   ├── native-ui/         ← UI primitives (stub → grows over time)
│   ├── native-config/     ← Env config and constants
│   ├── native-telemetry/  ← Analytics and crash reporting utilities
│   ├── native-quality/    ← QA helpers and readiness checkers
│   └── native-docs/       ← Structured documentation metadata
│
├── docs/                  ← Intelligence docs (lifecycle, ops, standards)
├── blueprints/            ← Platform-specific reference blueprints
├── checklists/            ← Release, quality, privacy, store readiness gates
├── templates/             ← Scaffolding templates (new apps, screens, features)
├── generators/            ← Interactive and script-based generators
├── scripts/               ← doctor, validate, create, clean
├── tooling/               ← Shared ESLint, TypeScript, Prettier configs
├── .claude/               ← Claude Code memory, prompts, commands, workflows
└── .agents/               ← Agent role definitions for multi-agent workflows
```

| Folder | Do | Don't |
|---|---|---|
| `apps/pilot-native/` | Add screens, demo features | Ship as client app |
| `apps/runner/` | Extend game mechanics | Add unrelated app logic |
| `apps/web/` | Update for scaffold changes | Add client-specific routes |
| `packages/` | Extract reusable primitives | Embed app-specific logic |
| `docs/` | Keep current, add new areas | Add client project docs here |
| `checklists/` | Keep up to date | Mark complete per-project here |
| `templates/` | Keep minimal and correct | Over-engineer |
| `scripts/` | Keep deterministic | Add interactive UI |
| `.claude/` | Document scaffold decisions | Store client secrets |

---

## 5. Quick Commands

```bash
# Environment
pnpm doctor               # Check local toolchain (Node, pnpm, Xcode, Java, Expo)
pnpm validate             # Check scaffold structure integrity (must exit 0)
pnpm typecheck            # TypeScript check all workspaces
pnpm lint                 # ESLint all workspaces
pnpm format:check         # Prettier check

# Development
pnpm dev:pilot            # Expo dev server for pilot-native
pnpm dev:runner           # Metro bundler for runner game (port 8081)
pnpm dev:web              # Next.js dev server for web app
pnpm ios                  # iOS Simulator — pilot-native
pnpm ios:runner           # iOS Simulator — runner game
pnpm android              # Android Emulator — pilot-native
pnpm web                  # Web browser — pilot-native

# Generators
pnpm create:native <name> # Stamp a new app from templates/expo-app/
pnpm scaffold             # Interactive project generator
pnpm create:feature <name># New feature module in pilot-native
pnpm create:screen <name> # New Expo Router screen in pilot-native

# Maintenance
pnpm clean                # Wipe build artifacts and caches
pnpm summary              # Print scaffold overview
```

**Full dev setup:**
```bash
nvm use
pnpm install
pnpm dev:pilot
```

---

## 6. Native App Pathways

| Pathway | When | First step |
|---|---|---|
| **Expo Managed** | All new projects | `pnpm create:native` → Expo Go |
| **Expo Bare/Prebuild** | When a native module requires it | `npx expo prebuild` |
| **React Native CLI** | Maximum native control | Clone `templates/expo-app/` and eject |
| **Pure iOS/Android** | Platform-specific only | Use `docs/ios/` or `docs/android/` |

**Default:** Start Expo Managed. Use prebuild only when a native module requires it. Document the reason in `docs/shared/00-project-overview.md`.

---

## 7. iOS / Xcode

**Setup chain:** Xcode → Command Line Tools → CocoaPods → `expo prebuild` → open `ios/*.xcworkspace`

**Key files:**
- `docs/ios/ios-setup.md` — full setup guide
- `docs/ios/signing-and-provisioning.md` — signing
- `checklists/ios-release-checklist.md` — pre-release gate
- `blueprints/ios/README.md` — iOS reference blueprint

**Rules:**
- Bundle ID: `com.{company}.{appslug}` — lowercase only
- Signing: automatic in dev, manual in release
- Entitlements: only add capabilities actually used
- Privacy manifest `PrivacyInfo.xcprivacy`: required for all App Store submissions (2024+)
- Run `pnpm doctor` before starting any native iOS work

**iCloud Drive + CocoaPods gotcha (applies to `apps/runner` too):**
```bash
# After every pnpm install — iCloud creates " 2" hardlink duplicates that break pod install
find node_modules/.pnpm -name "* 2" -delete -o -name "* 2.*" -delete
pod install
```

---

## 8. Android / Android Studio

**Setup chain:** Android Studio → SDK Manager (API 34+) → AVD Manager → `ANDROID_HOME` → `adb`

**Key files:**
- `docs/android/android-setup.md` — full setup guide
- `docs/android/signing-keystore.md` — keystore guide
- `checklists/android-release-checklist.md` — pre-release gate
- `blueprints/android/README.md` — Android reference blueprint

**Rules:**
- Application ID: `com.{company}.{appslug}` — must match Play Console
- `targetSdkVersion`: always match current Google Play requirement (34+ as of 2024)
- Keystore: **never commit to git** — store in `local.properties` (already in `.gitignore`)
- Data safety form: complete before Play Store submission
- Test on physical device before uploading to internal testing track

---

## 9. Expo / React Native

**Pilot app:** Expo SDK 56, Expo Router 56 (file-based routing), React Native 0.85

**Conventions:**
- Navigation: `expo-router` (no React Navigation setup)
- Safe areas: `react-native-safe-area-context` on all screens
- Theming: token-driven via `src/theme/tokens.ts` — no hardcoded colors
- Screens: `app/` directory (Expo Router convention)
- Shared logic: `src/` directory

**Adding a screen:**
```bash
pnpm create:screen settings
# Creates apps/pilot-native/app/settings.tsx
# → Add /settings to app/index.tsx SECTIONS array
```

Every new screen must: wrap in `AppShell`, include `<Stack.Screen options={{ title: '...' }} />`, use `tokens` for all styling, add `accessibilityRole="header"` on headings.

**Adding a feature:**
```bash
pnpm create:feature user-profile
# Creates apps/pilot-native/src/features/user-profile/
#   user-profile.data.ts  · user-profile.types.ts  · user-profile.screen.tsx
```

**Expo prebuild (when needed):**
```bash
cd apps/pilot-native && npx expo prebuild
open ios/PilotNative.xcworkspace
# Open android/ in Android Studio
```

**React Native rules:**
- `StyleSheet.create()` — never inline style objects
- `accessibilityLabel` on every interactive element
- `Platform.select()` for platform differences, not `if/else`
- Test on both iOS and Android before marking done

---

## 10. Accessibility Standards

Non-negotiable on every screen:

```tsx
// Pressable / TouchableOpacity
accessibilityRole="button"
accessibilityLabel="Descriptive action label"
accessibilityHint="What happens"  // if not obvious from label

// Headings
accessibilityRole="header"

// Meaningful images
accessibilityLabel="Description"
// Decorative images
accessible={false}
importantForAccessibility="no"  // Android
```

- Touch targets: ≥44×44pt (iOS) / ≥48×48dp (Android)
- Font size: ≥11pt/sp — support Dynamic Type (iOS) and font scale (Android)
- Verify with VoiceOver (iOS) and TalkBack (Android) before every release
- Gate: `checklists/accessibility-checklist.md`

---

## 11. Performance Standards

- Main thread: never block >16ms
- `StyleSheet.create()` only — no inline style objects
- `FlatList`/`SectionList` for lists >10 items — never `Array.map()` in render
- Use `getItemLayout` for fixed-height lists; always provide `keyExtractor`
- Cold start: <2s on mid-range device · Warm start: <500ms
- No blocking operations (storage, crypto, API) before first render
- Always specify image `width`/`height`; always set `resizeMode`
- Clean up subscriptions and pending async ops in `useEffect` return

---

## 12. Privacy & Security

1. No PII in analytics parameters — hash or anonymize user IDs
2. No secrets in source code — `.env` files only (already in `.gitignore`)
3. HTTPS only in production — no HTTP
4. Auth tokens: Keychain (iOS) / Keystore (Android) only — never `AsyncStorage`
5. Request permissions at point of use, never on launch
6. Gate analytics behind consent — no tracking before iOS ATT / Android consent granted
7. `PrivacyInfo.xcprivacy` required for all App Store submissions
8. Google Play data safety form must be complete and accurate

**Before adding a permission:** verify the feature actually requires it → add usage description to `Info.plist` / `AndroidManifest.xml` → document in `docs/shared/02-permission-privacy-matrix.md` → add to privacy checklist.

---

## 13. Analytics Standards

**Event naming:** `{domain}_{object}_{action}`
- `auth_user_login` · `screen_viewed` · `checkout_order_completed`
- Never: `loginEvent`, `productView`, `checkoutDone`

**Required baseline events:** `app_opened` · `screen_viewed` (with `screen_name`) · `app_backgrounded` · `error_caught` (with `error_type` and `screen` — no PII)

**Consent gate:**
```tsx
if (analyticsConsent.granted) {
  analytics.track('screen_viewed', { screen_name: 'home' });
}
```

Reference: `docs/analytics/event-taxonomy.md`

---

## 14. Code Style

**TypeScript:**
- `strict: true` always
- No `any` — use `unknown` with type guards
- No `as SomeType` — use type predicates
- Explicit return types on all exported functions
- `const` over `let`; named exports over default exports for reusable code

**React Native:**
- `StyleSheet.create()` for all styles
- Components: `PascalCase.tsx` · Screens (Expo Router): `camelCase.tsx`
- Data files: `name.data.ts` · Type files: `name.types.ts` · Util files: `name.utils.ts`
- No hardcoded colors, spacing, or font values — always use `tokens`

**Import order:**
1. React
2. React Native / Expo
3. Third-party packages
4. Internal packages (`@scaffold/*`)
5. Relative imports (`@/` or `../`)

---

## 15. Branch & Commit

**Branch:** `feat/` · `fix/` · `docs/` · `chore/` · `release/v{version}`

**Commit format:**
```
type(scope): short description

feat(pilot): add observability screen
fix(runner): correct lane collision hitbox
docs(ios): update signing guide for Xcode 26
chore: update Expo SDK to 56.x
```

**Types:** feat · fix · docs · chore · refactor · style · test · ci · release
**Scopes:** pilot · runner · web · packages · docs · scripts · checklists · tooling · templates

---

## 16. Release Operations

**iOS:**
1. `checklists/ios-release-checklist.md` — complete every item
2. `docs/release/release-runbook-ios.md`
3. Xcode: Archive → Validate → Upload to App Store Connect
4. TestFlight internal → external → submit for review

**Android:**
1. `checklists/android-release-checklist.md` — complete every item
2. `docs/release/release-runbook-android.md`
3. `./gradlew bundleRelease` → upload AAB to Play Store internal track
4. Staged rollout: 10% → 25% → 50% → 100%

**Version bumping:**
- iOS: `CFBundleShortVersionString` + `CFBundleVersion`
- Android: `versionName` + `versionCode` (must always increase)
- Expo: `version` in `app.config.ts`

**After release:** `git tag v{version}` → push → update `CHANGELOG.md` → monitor Crashlytics/Sentry for 48h

---

## 17. Troubleshooting

**When something breaks:**
1. Read the full error message
2. `pnpm doctor` — check environment
3. `pnpm validate` — check scaffold integrity
4. `.claude/troubleshooting.md` — known issues
5. `.agents/<specialist>.md` — relevant agent context
6. Never use `--force` or `--reset-hard` without understanding why

**Common fixes:**
```bash
pnpm clean && pnpm install && pnpm dev:pilot   # Metro cache
pnpm install --no-frozen-lockfile              # Dependency conflicts
rm -rf apps/pilot-native/.expo                # TypeScript type cache
rm -rf apps/runner/.expo                      # Runner type cache
```

**Never:** `rm -rf node_modules && npm install` — use pnpm always.

---

## 18. Agent Routing

| Task | Agent |
|---|---|
| Architecture decisions | `.agents/architect.md` |
| iOS / Xcode / signing | `.agents/ios-engineer.md` |
| Android / Gradle / Play Store | `.agents/android-engineer.md` |
| Expo / React Native / screens | `.agents/react-native-engineer.md` |
| UI components / design tokens | `.agents/ux-ui-engineer.md` |
| Accessibility audit | `.agents/accessibility-specialist.md` |
| Performance profiling | `.agents/performance-engineer.md` |
| Privacy / permissions / security | `.agents/security-privacy-specialist.md` |
| Release / TestFlight / Play | `.agents/release-manager.md` |
| Tests / quality gates | `.agents/qa-engineer.md` |
| Docs / checklists | `.agents/documentation-engineer.md` |
| Multi-agent coordination | `.agents/prompt-orchestrator.md` |

---

## 19. Output Quality Bar

Every AI output must pass before merge:

- [ ] Works in Expo Go (pilot app changes)
- [ ] `pnpm typecheck` — zero errors
- [ ] `pnpm lint` — zero errors
- [ ] `pnpm validate` — exits 0
- [ ] Every interactive element has `accessibilityLabel`
- [ ] All styling uses `tokens` — no hardcoded values
- [ ] Real content — no lorem ipsum, no "TODO: implement this"
- [ ] Edge cases identified
- [ ] Non-obvious decisions have a comment or doc link
- [ ] No destructive changes without clear rationale

**The bar is production-ready scaffold quality, not prototype quality.**

---

## 20. apps/runner — Runner Game (Very Serious Games)

An endless runner game — a concrete, shippable example of a scaffold-generated native app.

```bash
pnpm dev:runner     # Metro bundler on port 8081
pnpm ios:runner     # Build + launch on iOS Simulator
```

**Source layout:**
```
apps/runner/
├── app/
│   ├── _layout.tsx         ← StatusBar hidden, SafeAreaProvider, SystemUI bg
│   └── index.tsx           ← Single route → <GameScreen />
├── src/
│   ├── game/
│   │   ├── constants.ts    ← All tunable values (speed, lanes, hitbox, spawn intervals)
│   │   ├── engine.ts       ← Pure TS game logic — no React, fully testable
│   │   └── types.ts        ← GameState, Obstacle, Lane, GamePhase
│   ├── hooks/
│   │   ├── useGameLoop.ts      ← rAF loop, countdown, highscore I/O
│   │   ├── useSwipeGesture.ts  ← Native touch responder (no gesture library)
│   │   └── useHaptics.ts       ← expo-haptics wrappers per event type
│   ├── components/
│   │   ├── Player.tsx          ← Spring lane transition, hit flash
│   │   ├── ObstacleView.tsx    ← Shapes: block, spike, wall
│   │   ├── Ground.tsx          ← Scrolling perspective depth lines
│   │   ├── HUD.tsx             ← Score, lives, combo
│   │   ├── StartScreen.tsx     ← Animated entry, personal best, instructions
│   │   ├── CountdownOverlay.tsx← 3-2-1 spring-pop countdown
│   │   ├── DeathScreen.tsx     ← Screen shake, new-best badge, restart
│   │   └── PauseOverlay.tsx    ← Pause state UI
│   ├── screens/
│   │   └── GameScreen.tsx      ← Wires all components, dispatches by game phase
│   ├── store/
│   │   └── highscore.ts        ← AsyncStorage get/set (key: "runner:highscore")
│   └── theme/
│       └── tokens.ts           ← Game palette (dark, purple accent, red obstacle)
├── app.json                    ← bundleIdentifier: com.veryseriousgames.runner
├── metro.config.js             ← Monorepo resolver: nodeModulesPaths + extraNodeModules
└── tsconfig.json               ← Extends expo/tsconfig.base, paths: @/* → ./src/*
```

**Architecture contract:**
- `engine.ts` is pure TypeScript — no React, no side effects. Pass state in, get next state out.
- `useGameLoop.ts` owns the `requestAnimationFrame` loop and bridges engine output to React state.
- Components are display-only — props in, callbacks out. No game logic in components.
- All tuning values live exclusively in `constants.ts`.

**Critical monorepo gotchas:**
- iCloud Drive creates `" 2"` hardlink duplicates that break CocoaPods/Swift compilation. After every `pnpm install`: `find node_modules/.pnpm -name "* 2" -delete -o -name "* 2.*" -delete && pod install`
- `metro.config.js` pins `react` and `react-native` to runner's own `node_modules` — prevents version mismatch with hoisted packages.
- pnpm overrides live in `pnpm-workspace.yaml` (not `package.json`) — pnpm 11+ moved them there.
- `ReactNativeRenderer-dev.js` version check patched to `.startsWith("19.2.")` — RN 0.85.3 bundles renderer@19.2.3 but Expo 56 peers on react@19.2.6.

**Extending the game:**
- New obstacle shape: add to `ObstacleShape` in `types.ts` → handle in `engine.ts` spawn → add visual in `ObstacleView.tsx`
- New game mode: extend `GamePhase` in `types.ts` → handle in `engine.ts` tick → add overlay component
- Sound: add `expo-av`, hook into `shouldHapticDodge`/`shouldHapticHit` flags from `TickResult`
- Leaderboard: extend `highscore.ts` (same AsyncStorage pattern, or swap to remote service)
