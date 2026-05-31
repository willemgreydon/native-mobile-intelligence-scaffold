# Native Mobile Intelligence Scaffold

A production-grade, reusable monorepo scaffold for every future iOS, Android, Expo, and React Native project. Clone it, copy it, or generate from it.

**213 files. 58/58 validation checks. Typecheck 7/7. Lint 7/7.**

---

## What this scaffold is

- **Pilot app** — Expo Router / React Native reference app (iOS + Android + Web), 8 intelligence screens
- **AI operating system** — `CLAUDE.md` + `AGENTS.md` + `.claude/` + `.agents/` for Claude Code
- **Documentation library** — iOS, Android, store, QA, security, analytics, design, release (20+ docs)
- **Checklists** — iOS/Android release, App Store, Google Play, accessibility, UX, privacy, performance, analytics, crash reporting, kickoff (11 checklists)
- **Blueprints** — 11 platform-specific reference guides
- **Project generator** — `pnpm create:native my-app` in 60 seconds
- **Screen & feature generators** — `pnpm create:screen`, `pnpm create:feature`
- **Templates** — expo-app, screen, component, feature, release docs, store listing
- **Monorepo** — pnpm workspaces + Turbo, apps/ + packages/ + tooling/

## What this is not

Not a production app. Not a UI kit. Not a replacement for Xcode or Android Studio.

---

## Who it is for

- Claus building native apps for clients and personal projects
- Any developer inheriting native mobile work
- AI agents (Claude Code) operating autonomously on native projects

---

## Quick start

```bash
cd /Users/clausrainer/Desktop/native-mobile-intelligence-scaffold
nvm use             # Node 24 (reads .nvmrc)
pnpm install
pnpm dev:pilot      # Expo dev server → scan QR with Expo Go
```

---

## Run the pilot app

```bash
pnpm dev:pilot      # Expo Go (scan QR — fastest, no native build)
pnpm ios            # iOS Simulator (requires Xcode)
pnpm android        # Android Emulator (requires Android Studio)
pnpm web            # Browser
pnpm summary        # Print all commands and status
```

---

## Run iOS

```bash
pnpm ios
# Requires: Xcode 16+, xcode-select --install, CocoaPods

# Or generate native folder and open in Xcode:
cd apps/pilot-native && npx expo prebuild
open ios/PilotNative.xcworkspace
```

---

## Run Android

```bash
pnpm android
# Requires: Android Studio, SDK 34+, AVD running, ANDROID_HOME set

# Or generate native folder and open in Android Studio:
cd apps/pilot-native && npx expo prebuild
# Open android/ in Android Studio
```

---

## Create a new native app project

```bash
pnpm create:native my-client-app
cd my-client-app
pnpm install
pnpm dev

# Interactive generator:
pnpm scaffold
```

After creation:
1. Edit `app.config.ts` with real bundle ID
2. Replace placeholder PNG assets (icon, splash)
3. Fill `docs/shared/00-project-overview.md`
4. Run `pnpm install && pnpm dev`

---

## Create a screen

```bash
pnpm create:screen settings
# Creates apps/pilot-native/app/settings.tsx
```

---

## Create a feature module

```bash
pnpm create:feature user-profile
# Creates apps/pilot-native/src/features/user-profile/
```

---

## Quality gates

```bash
pnpm validate       # Scaffold structure — 58 checks
pnpm doctor         # Toolchain check
pnpm typecheck      # TypeScript — 7 workspaces
pnpm lint           # ESLint — 7 workspaces
pnpm format         # Prettier
pnpm clean          # Remove build artifacts
```

All must pass before merge. CI enforces `validate`, `typecheck`, `lint` on every push.

---

## Claude Code usage

`CLAUDE.md` at the root contains complete operating instructions for AI agents.

Read it first. It covers:
- Golden rules (§5)
- Architecture map (§8)
- Folder responsibilities (§9)
- iOS, Android, Expo strategies (§11–13)
- Accessibility, performance, privacy standards (§14–16)
- How to create projects, screens, features (§22–24)
- Agent routing rules (§29)

---

## Agent system

`.agents/` contains 12 role definitions. Use them to get domain-appropriate help:

```
# In Claude Code, load the relevant agent:
Read .agents/ios-engineer.md and act as the iOS Engineer.
```

| Task | Agent |
|---|---|
| Architecture | `.agents/architect.md` |
| iOS/Xcode | `.agents/ios-engineer.md` |
| Android/Play | `.agents/android-engineer.md` |
| Expo/RN screens | `.agents/react-native-engineer.md` |
| Design tokens | `.agents/ux-ui-engineer.md` |
| Accessibility | `.agents/accessibility-specialist.md` |
| Performance | `.agents/performance-engineer.md` |
| Privacy/security | `.agents/security-privacy-specialist.md` |
| Release ops | `.agents/release-manager.md` |
| QA/testing | `.agents/qa-engineer.md` |
| Documentation | `.agents/documentation-engineer.md` |
| Multi-agent | `.agents/prompt-orchestrator.md` |

---

## Folder structure

```
CLAUDE.md                      AI operating instructions
AGENTS.md                      Agent role definitions
apps/
  pilot-native/                Expo Router React Native reference app
  web/                         Next.js web reference interface
packages/
  native-ui/                   Shared UI primitives
  native-config/               Shared config
  native-telemetry/            Analytics utilities
  native-quality/              QA helpers
  native-docs/                 Doc metadata
blueprints/                    Platform reference guides (11 areas)
checklists/                    Release and quality checklists (11 files)
docs/                          Intelligence documentation (20+ files)
generators/                    Interactive project generators
scripts/                       doctor, validate, create, clean
templates/                     expo-app, screen, component, feature, store listing
tooling/                       ESLint, TypeScript, Prettier, VS Code
.claude/                       AI operating system (prompts, commands, workflows, memory)
.agents/                       Agent role files (12 specialists)
.vscode/                       VS Code settings and extension recommendations
.github/workflows/             CI validation (validate, typecheck, lint on every push)
```

---

## Xcode setup

```bash
# 1. Install Xcode from Mac App Store
# 2. Install Command Line Tools
xcode-select --install
# 3. Install CocoaPods
sudo gem install cocoapods
# 4. Verify
pnpm doctor

# Full guide:
open docs/ios/ios-setup.md
```

---

## Android Studio setup

```bash
# 1. Install Android Studio: https://developer.android.com/studio
# 2. SDK Manager → Install Android API 34+
# 3. AVD Manager → Create Virtual Device (Pixel 8 recommended)
# 4. Add to ~/.zshrc:
export ANDROID_HOME="$HOME/Library/Android/sdk"
export PATH="$ANDROID_HOME/platform-tools:$PATH"
# 5. Verify
source ~/.zshrc && pnpm doctor

# Full guide:
open docs/android/android-setup.md
```

---

## Expo workflow

```bash
# Development (Expo Go):
pnpm dev:pilot      # Scan QR with Expo Go

# Specific device:
pnpm ios            # iOS Simulator
pnpm android        # Android Emulator

# Native build (when native modules needed):
cd apps/pilot-native
npx expo prebuild

# Full guide:
open docs/expo-pilot-workflow.md
```

---

## Release operations

**iOS release:**
```bash
open checklists/ios-release-checklist.md    # Complete every item
open docs/release/release-runbook-ios.md    # Follow step by step
# Then: Xcode → Archive → Distribute → App Store Connect
```

**Android release:**
```bash
open checklists/android-release-checklist.md
open docs/release/release-runbook-android.md
# Then: ./gradlew bundleRelease → Play Console upload
```

---

## Troubleshooting

See `.claude/troubleshooting.md` for common issues and fixes.

**Quick fixes:**
```bash
# Metro cache:
pnpm clean && pnpm install && pnpm dev:pilot

# Expo version mismatch:
cd apps/pilot-native && npx expo install --fix

# Node version:
nvm use
```

---

## Copy/paste guide

**Option A — Clone:**
```bash
git clone <repo> my-project && cd my-project
pnpm install && pnpm dev:pilot
```

**Option B — Generate:**
```bash
pnpm create:native my-project
```

**Option C — Docs only:**
```bash
cp -r docs/ checklists/ blueprints/ /path/to/existing-project/
```

See `docs/scaffold-copy-paste-guide.md` for full guide.

---

## Maintenance guide

- Update Expo SDK: check `expo.dev/changelog`, run `npx expo install --fix`
- Update checklists when App Store/Play Store requirements change
- Add new patterns discovered in client projects back to `templates/`
- Document every architecture decision in `.claude/memory/architecture-decisions.md`
- Run `pnpm validate` after any structural change

---

## Tech stack

| | Technology | Version |
|---|---|---|
| Native | Expo + React Native | SDK 56, RN 0.85 |
| Navigation | Expo Router | 56.x |
| Web | Next.js 15 | App Router |
| Language | TypeScript | 5.7+ (strict) |
| Packages | pnpm workspaces | 11+ |
| Builds | Turbo | 2.x |
| Node | 24 | .nvmrc |
